import math
from django.conf import settings
from django.shortcuts import render
from django.http import HttpResponse, JsonResponse
from django.db.models import Q
from .models import State, District, Taluka, Market, Crop, MarketPrice, MarketArrival


def frontend_app_view(request):
    """Serve the built frontend SPA entrypoint from dist/index.html."""
    index_path = settings.BASE_DIR / 'dist' / 'index.html'
    if index_path.exists():
        return HttpResponse(index_path.read_text(encoding='utf-8'), content_type='text/html; charset=utf-8')
    return index_view(request)


def _parse_positive_int(raw_val):
    """Safely parse a positive integer ID; returns None if invalid or non-numeric."""
    if not raw_val:
        return None
    s = str(raw_val).strip()
    if not s.isdigit():
        return None
    val = int(s)
    return val if val > 0 else None


def _parse_bounded_float(raw_val, default, min_val, max_val):
    """Safely parse a finite float within [min_val, max_val]."""
    try:
        val = float(raw_val)
        if not math.isfinite(val):
            return default
        return max(min_val, min(max_val, val))
    except (ValueError, TypeError):
        return default

def index_view(request):
    """Renders the Bajar Bhav web home portal with full overview"""
    markets = Market.objects.filter(is_active=True).select_related('district')
    crops = Crop.objects.filter(is_active=True)
    latest_prices = MarketPrice.objects.select_related('crop', 'market', 'market__district').order_by('-reporting_date', '-modal_price')[:30]
    
    context = {
        'markets': markets,
        'crops': crops,
        'latest_prices': latest_prices,
        'current_page': 'home',
        'app_name': 'Bajar Bhav (बाजार भाव)',
    }
    return render(request, 'index.html', context)

def search_view(request):
    """Renders the Market & Crop Search page with filters"""
    districts = District.objects.all().order_by('name')
    crops = Crop.objects.filter(is_active=True).order_by('name')
    
    selected_district_id = request.GET.get('district_id', '').strip()
    selected_crop_id = request.GET.get('crop_id', '').strip()
    search_query = request.GET.get('q', '').strip()[:100]
    
    query = MarketPrice.objects.select_related('crop', 'market', 'market__district')
    
    district_int = _parse_positive_int(selected_district_id)
    if district_int is not None:
        query = query.filter(market__district_id=district_int)
        
    crop_int = _parse_positive_int(selected_crop_id)
    if crop_int is not None:
        query = query.filter(crop_id=crop_int)
        
    if search_query:
        query = query.filter(
            Q(crop__name__icontains=search_query) |
            Q(crop__marathi_name__icontains=search_query) |
            Q(market__name__icontains=search_query) |
            Q(market__marathi_name__icontains=search_query) |
            Q(market__district__name__icontains=search_query)
        )
        
    prices = query.order_by('-modal_price')[:60]
    
    context = {
        'districts': districts,
        'crops': crops,
        'prices': prices,
        'selected_district_id': selected_district_id,
        'selected_crop_id': selected_crop_id,
        'search_query': search_query,
        'current_page': 'search',
    }
    return render(request, 'search.html', context)

def calculator_view(request):
    """
    True Net Profit & Freight Calculator
    Net Cash = (Modal Price * Quantity) - Freight - Cess - Hamali
    """
    crops = Crop.objects.filter(is_active=True).order_by('name')
    
    crop_int = _parse_positive_int(request.GET.get('crop_id'))
    if crop_int is not None:
        selected_crop = Crop.objects.filter(id=crop_int).first()
    else:
        selected_crop = Crop.objects.filter(name='Onion').first() or crops.first()
        
    quantity = _parse_bounded_float(request.GET.get('quantity', 30), 30.0, 1.0, 10000.0)
    km_rate = _parse_bounded_float(request.GET.get('km_rate', 28), 28.0, 1.0, 500.0)
    base_distance = _parse_bounded_float(request.GET.get('distance', 45), 45.0, 1.0, 3000.0)

    # Distance map for typical major mandis from farm hubs
    distance_map = {
        'Lasalgaon APMC': 35,
        'Pimpalgaon Baswant APMC': 42,
        'Pune APMC (Gultekdi)': 120,
        'Vashi APMC Navi Mumbai': 195,
        'Rahuri APMC': 75,
        'Solapur APMC': 220,
        'Kolhapur APMC': 240,
        'Nagpur APMC (Kalamna)': 480,
        'Jadhavwadi APMC Sambhajinagar': 110,
    }

    comparisons = []
    if selected_crop:
        prices = MarketPrice.objects.filter(crop=selected_crop).select_related('market', 'market__district')
        for p in prices:
            mkt_dist = distance_map.get(p.market.name, int(base_distance))
            gross = float(p.modal_price) * quantity
            freight = (mkt_dist * km_rate) + 250.0 # base handling
            cess = gross * 0.0105 # 1.05% APMC market cess
            hamali = quantity * 15.0 # ₹15 per quintal
            total_deductions = freight + cess + hamali
            net_profit = gross - total_deductions
            net_rate_per_kg = round(net_profit / (quantity * 100), 2) if quantity > 0 else 0
            
            comparisons.append({
                'market': p.market,
                'modal_price': float(p.modal_price),
                'distance': mkt_dist,
                'gross_revenue': gross,
                'freight_cost': freight,
                'cess_and_hamali': cess + hamali,
                'total_deductions': total_deductions,
                'net_cash_in_hand': net_profit,
                'net_rate_per_kg': net_rate_per_kg,
            })
            
        comparisons.sort(key=lambda x: x['net_cash_in_hand'], reverse=True)

    context = {
        'crops': crops,
        'selected_crop': selected_crop,
        'quantity': int(quantity),
        'km_rate': int(km_rate),
        'base_distance': int(base_distance),
        'comparisons': comparisons,
        'current_page': 'calculator',
    }
    return render(request, 'calculator.html', context)

def forecast_view(request):
    """Renders 7-day price forecast and hold/sell advice"""
    context = {
        'current_page': 'forecast',
    }
    return render(request, 'forecast.html', context)

def arrivals_view(request):
    """Renders APMC arrival trends and supply pressure analysis"""
    arrivals = MarketArrival.objects.select_related('market', 'crop', 'market__district').order_by('-arrival_quantity')
    context = {
        'arrivals': arrivals,
        'current_page': 'arrivals',
    }
    return render(request, 'arrivals.html', context)

def bulletin_view(request):
    """Renders the official Daily APMC bulletin with verified data"""
    prices = MarketPrice.objects.select_related('crop', 'market', 'market__district').order_by('-modal_price')
    context = {
        'prices': prices,
        'current_page': 'bulletin',
    }
    return render(request, 'bulletin.html', context)

def admin_dashboard_view(request):
    """Renders the APMC Admin Portal & database overview"""
    context = {
        'states_count': State.objects.count(),
        'districts_count': District.objects.count(),
        'markets_count': Market.objects.count(),
        'crops_count': Crop.objects.count(),
        'prices_count': MarketPrice.objects.count(),
        'arrivals_count': MarketArrival.objects.count(),
        'current_page': 'admin_dashboard',
    }
    return render(request, 'admin_dashboard.html', context)

def spa_view(request):
    """Renders the interactive React SPA view inside Django"""
    context = {
        'current_page': 'spa',
    }
    return render(request, 'spa.html', context)

# --- JSON API Endpoints for dynamic client requests ---

def api_prices(request):
    """Returns verified spot market prices in JSON format"""
    crop_int = _parse_positive_int(request.GET.get('crop_id'))
    district_int = _parse_positive_int(request.GET.get('district_id'))
    
    query = MarketPrice.objects.select_related('crop', 'market', 'market__district').all()
    if crop_int is not None:
        query = query.filter(crop_id=crop_int)
    if district_int is not None:
        query = query.filter(market__district_id=district_int)
        
    data = []
    for p in query[:50]:
        data.append({
            'crop_name': p.crop.name,
            'crop_marathi': p.crop.marathi_name,
            'market_name': p.market.name,
            'district': p.market.district.name,
            'min_price': float(p.min_price),
            'max_price': float(p.max_price),
            'modal_price': float(p.modal_price),
            'price_per_kg': round(float(p.modal_price) / 100, 1),
            'reporting_date': p.reporting_date.strftime('%Y-%m-%d'),
            'variety': p.variety,
        })
    return JsonResponse({'status': 'success', 'records': data})

def api_calculate_profit(request):
    """JSON API for True Net Profit calculation"""
    crop_int = _parse_positive_int(request.GET.get('crop_id', 1))
    if crop_int is None:
        return JsonResponse({'status': 'error', 'message': 'Invalid crop_id parameter.'}, status=400)

    quantity = _parse_bounded_float(request.GET.get('quantity', 30), 30.0, 1.0, 10000.0)
    km_rate = _parse_bounded_float(request.GET.get('km_rate', 28), 28.0, 1.0, 500.0)

    prices = MarketPrice.objects.filter(crop_id=crop_int).select_related('market', 'market__district')
    results = []

    for p in prices:
        gross = float(p.modal_price) * quantity
        distance_km = 45
        freight = distance_km * km_rate + 250
        cess = gross * 0.0105
        hamali = quantity * 15
        total_deductions = freight + cess + hamali
        net_profit = gross - total_deductions

        results.append({
            'market_name': p.market.name,
            'modal_price': float(p.modal_price),
            'gross_revenue': round(gross, 2),
            'freight_cost': round(freight, 2),
            'mandi_cess': round(cess, 2),
            'hamali': round(hamali, 2),
            'total_deductions': round(total_deductions, 2),
            'net_cash_in_hand': round(net_profit, 2),
            'net_rate_per_kg': round(net_profit / (quantity * 100), 2),
        })

    results.sort(key=lambda x: x['net_cash_in_hand'], reverse=True)
    return JsonResponse({'status': 'success', 'comparisons': results})
