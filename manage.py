#!/usr/bin/env python3
"""
manage.py
Command-line utility for Bajar Bhav (बाजार भाव) APMC Market Intelligence System.
Usage:
    python manage.py runserver
    python manage.py migrate
    python manage.py createsuperuser
"""
import os
import sys

def main():
    """Run administrative tasks."""
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'bajar_bhav.settings')
    
    # If runserver is invoked without a specific address/port, default to 127.0.0.1:3000
    if len(sys.argv) == 2 and sys.argv[1] == 'runserver':
        sys.argv.append('127.0.0.1:3000')
        print("🌾 [Bajar Bhav] Starting Django server on http://127.0.0.1:3000/ (Port 3000)")
    
    try:
        from django.core.management import execute_from_command_line
    except ImportError as exc:
        raise ImportError(
            "Couldn't import Django. Are you sure it's installed and "
            "available on your PYTHONPATH environment variable? Did you "
            "forget to activate a virtual environment?"
        ) from exc
    execute_from_command_line(sys.argv)

if __name__ == '__main__':
    main()

