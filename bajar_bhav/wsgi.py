"""
WSGI config for Bajar Bhav project.
"""
import os
from django.core.wsgi import get_wsgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'bajar_bhav.settings')
application = get_wsgi_application()
