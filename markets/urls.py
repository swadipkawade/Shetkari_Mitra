from django.urls import path
from . import views

urlpatterns = [
    # Full Website Pages (HTML views)
    path('', views.index_view, name='home'),
    path('search/', views.search_view, name='search'),
    path('calculator/', views.calculator_view, name='calculator'),
    path('forecast/', views.forecast_view, name='forecast'),
    path('arrivals/', views.arrivals_view, name='arrivals'),
    path('bulletin/', views.bulletin_view, name='bulletin'),
    path('admin-dashboard/', views.admin_dashboard_view, name='admin_dashboard'),
    path('app/', views.spa_view, name='spa'),

    # JSON API endpoints
    path('api/prices/', views.api_prices, name='api_prices'),
    path('api/calculate-profit/', views.api_calculate_profit, name='api_calculate_profit'),
]
