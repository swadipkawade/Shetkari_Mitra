from django.contrib import admin
from .models import State, District, Taluka, Market, Crop, MarketPrice, MarketArrival

@admin.register(State)
class StateAdmin(admin.ModelAdmin):
    list_display = ('name', 'code', 'marathi_name')

@admin.register(District)
class DistrictAdmin(admin.ModelAdmin):
    list_display = ('name', 'state', 'marathi_name')
    list_filter = ('state',)

@admin.register(Taluka)
class TalukaAdmin(admin.ModelAdmin):
    list_display = ('name', 'district', 'marathi_name')
    list_filter = ('district',)

@admin.register(Market)
class MarketAdmin(admin.ModelAdmin):
    list_display = ('name', 'district', 'market_type', 'is_active')
    list_filter = ('district', 'is_active')
    search_fields = ('name', 'marathi_name')

@admin.register(Crop)
class CropAdmin(admin.ModelAdmin):
    list_display = ('name', 'marathi_name', 'category', 'default_unit', 'is_active')
    list_filter = ('category', 'is_active')
    search_fields = ('name', 'marathi_name')

@admin.register(MarketPrice)
class MarketPriceAdmin(admin.ModelAdmin):
    list_display = ('crop', 'market', 'modal_price', 'min_price', 'max_price', 'reporting_date')
    list_filter = ('reporting_date', 'crop', 'market')
    search_fields = ('crop__name', 'market__name')

@admin.register(MarketArrival)
class MarketArrivalAdmin(admin.ModelAdmin):
    list_display = ('crop', 'market', 'arrival_quantity', 'unit', 'reporting_date')
    list_filter = ('reporting_date', 'crop')
