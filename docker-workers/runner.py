#!/usr/bin/env python3
"""
Code execution worker container
Runs user submitted code safely in sandboxed environment
"""

import sys
import os
import subprocess
import json
import tempfile
import time
from pathlib import Path

class CodeRunner:
    TIMEOUT = 30  # seconds
    MEMORY_LIMIT = 256  # MB
    
    LANGUAGE_CONFIG = {
        'java': {
            'extension': '.java',
            'compile': 'javac {file}',
            'run': 'java -cp {dir} Main',
            'needs_class': True
        },
        'python': {
            'extension': '.py',
            'compile': None,
            'run': 'python {file}',
            'needs_class': False
        },
        'cpp': {
            'extension': '.cpp',
            'compile': 'g++ -o {output} {file}',
            'run': '{output}',
            'needs_class': False
        },
        'javascript': {
            'extension': '.js',
            'compile': None,
            'run': 'node {file}',
            'needs_class': False
        }
    }
    
    def __init__(self):
        self.temp_dir = tempfile.mkdtemp()
    
    def run_code(self, language: str, code: str, test_input: str) -> dict:
        """Execute code with given test input"""
        try:
            config = self.LANGUAGE_CONFIG.get(language)
            if not config:
                return {'error': f'Unsupported language: {language}'}
            
            # Write code to file
            file_path = Path(self.temp_dir) / f'Main{config["extension"]}'
            file_path.write_text(code)
            
            # Compile if needed
            if config['compile']:
                compile_cmd = config['compile'].format(
                    file=str(file_path),
                    dir=self.temp_dir,
                    output=str(Path(self.temp_dir) / 'Main')
                )
                result = subprocess.run(
                    compile_cmd,
                    shell=True,
                    capture_output=True,
                    timeout=self.TIMEOUT
                )
                if result.returncode != 0:
                    return {
                        'status': 'COMPILATION_ERROR',
                        'error': result.stderr.decode('utf-8', errors='ignore')
                    }
            
            # Run code
            run_cmd = config['run'].format(
                file=str(file_path),
                dir=self.temp_dir,
                output=str(Path(self.temp_dir) / 'Main')
            )
            
            start_time = time.time()
            result = subprocess.run(
                run_cmd,
                shell=True,
                input=test_input.encode('utf-8'),
                capture_output=True,
                timeout=self.TIMEOUT,
                cwd=self.temp_dir
            )
            runtime_ms = int((time.time() - start_time) * 1000)
            
            if result.returncode != 0:
                return {
                    'status': 'RUNTIME_ERROR',
                    'error': result.stderr.decode('utf-8', errors='ignore'),
                    'runtime_ms': runtime_ms
                }
            
            output = result.stdout.decode('utf-8', errors='ignore').strip()
            return {
                'status': 'SUCCESS',
                'output': output,
                'runtime_ms': runtime_ms
            }
            
        except subprocess.TimeoutExpired:
            return {
                'status': 'TIME_LIMIT_EXCEEDED',
                'error': f'Execution timeout after {self.TIMEOUT} seconds'
            }
        except Exception as e:
            return {
                'status': 'ERROR',
                'error': str(e)
            }
    
    def cleanup(self):
        """Clean up temporary files"""
        import shutil
        if os.path.exists(self.temp_dir):
            shutil.rmtree(self.temp_dir)

if __name__ == '__main__':
    # Example usage
    runner = CodeRunner()
    
    result = runner.run_code(
        'python',
        'print("Hello, World!")',
        ''
    )
    print(json.dumps(result, indent=2))
    
    runner.cleanup()
