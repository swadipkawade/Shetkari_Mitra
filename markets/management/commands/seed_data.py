from django.core.management.base import BaseCommand
from datetime import date, timedelta
from markets.models import State, District, Taluka, Market, Crop, MarketPrice, MarketArrival

class Command(BaseCommand):
    help = 'Seeds initial Maharashtra APMC mandis, crop prices, and arrival trends'

    def handle(self, *args, **options):
        # 1. State
        mh, _ = State.objects.get_or_create(name='Maharashtra', code='MH', marathi_name='महाराष्ट्र')

        # 2. Districts
        pune_d, _ = District.objects.get_or_create(state=mh, name='Pune', marathi_name='पुणे')
        nsk_d, _ = District.objects.get_or_create(state=mh, name='Nashik', marathi_name='नाशिक')
        ah_d, _ = District.objects.get_or_create(state=mh, name='Ahmednagar', marathi_name='अहमदनगर')
        slp_d, _ = District.objects.get_or_create(state=mh, name='Solapur', marathi_name='सोलापूर')
        kop_d, _ = District.objects.get_or_create(state=mh, name='Kolhapur', marathi_name='कोल्हापूर')
        mum_d, _ = District.objects.get_or_create(state=mh, name='Navi Mumbai', marathi_name='नवी मुंबई')
        ngp_d, _ = District.objects.get_or_create(state=mh, name='Nagpur', marathi_name='नागपूर')
        csn_d, _ = District.objects.get_or_create(state=mh, name='Chhatrapati Sambhajinagar', marathi_name='छत्रपती संभाजीनगर')

        # 3. Markets
        markets_dict = {}
        market_defs = [
            (nsk_d, 'Lasalgaon APMC', 'लासलगाव कृषी उत्पन्न बाजार समिती', 'Niphad, Nashik'),
            (pune_d, 'Pune APMC (Gultekdi)', 'पुणे कृ.उ.बा.स. (गुलटेकडी मार्केट यार्ड)', 'Gultekdi, Pune'),
            (nsk_d, 'Pimpalgaon Baswant APMC', 'पिंपळगाव बसवंत कृ.उ.बा.स.', 'Pimpalgaon, Niphad, Nashik'),
            (ah_d, 'Rahuri APMC', 'राहुरी कृ.उ.बा.स.', 'Rahuri, Ahmednagar'),
            (slp_d, 'Solapur APMC', 'सोलापूर कृ.उ.बा.स.', 'Solapur North'),
            (kop_d, 'Kolhapur APMC', 'कोल्हापूर शाहू मार्केट यार्ड', 'Kolhapur City'),
            (mum_d, 'Vashi APMC Navi Mumbai', 'वाशी कृषी उत्पन्न बाजार समिती (मुंबई)', 'Turbhe, Navi Mumbai'),
            (ngp_d, 'Nagpur APMC (Kalamna)', 'नागपूर कृ.उ.बा.स. (कळमना मार्केट)', 'Kalamna, Nagpur'),
            (csn_d, 'Jadhavwadi APMC Sambhajinagar', 'जाधववाडी कृ.उ.बा.स. (संभाजीनगर)', 'Jadhavwadi, CSN'),
        ]

        for dist, name, marathi, addr in market_defs:
            m, _ = Market.objects.get_or_create(
                district=dist,
                name=name,
                defaults={'marathi_name': marathi, 'address': addr, 'market_type': 'APMC Principal Yard'}
            )
            markets_dict[name] = m

        # 4. Crops
        crops_dict = {}
        crop_defs = [
            ('Onion', 'कांदा', 'Vegetables'),
            ('Tomato', 'टोमॅटो', 'Vegetables'),
            ('Soybean', 'सोयाबीन', 'Oilseeds'),
            ('Pomegranate', 'डाळिंब', 'Fruits'),
            ('Cotton', 'कापूस', 'Commercial'),
            ('Wheat', 'गहू', 'Cereals'),
            ('Maize', 'मका', 'Cereals'),
            ('Green Chilli', 'हिरवी मिरची', 'Vegetables'),
        ]

        for name, marathi, cat in crop_defs:
            c, _ = Crop.objects.get_or_create(name=name, defaults={'marathi_name': marathi, 'category': cat})
            crops_dict[name] = c

        # 5. Prices
        today = date(2026, 10, 23)
        prices_data = [
            ('Lasalgaon APMC', 'Onion', 'Garva (उन्हाळी)', 2150, 2850, 2580),
            ('Pune APMC (Gultekdi)', 'Onion', 'Garva (उन्हाळी)', 2200, 2950, 2650),
            ('Pimpalgaon Baswant APMC', 'Onion', 'Pol (पोळ लाल)', 1900, 2600, 2350),
            ('Vashi APMC Navi Mumbai', 'Onion', 'Nashik Super', 2400, 3200, 2900),
            ('Solapur APMC', 'Onion', 'Red Medium', 1800, 2500, 2250),
            ('Pimpalgaon Baswant APMC', 'Tomato', 'Hybrid No. 1', 1600, 2450, 2100),
            ('Pune APMC (Gultekdi)', 'Tomato', 'Hybrid Table', 1800, 2600, 2280),
            ('Vashi APMC Navi Mumbai', 'Tomato', 'Special Select', 2000, 2800, 2450),
            ('Rahuri APMC', 'Soybean', 'Yellow JS-335', 4200, 4850, 4680),
            ('Nagpur APMC (Kalamna)', 'Soybean', 'Yellow Standard', 4100, 4750, 4590),
            ('Jadhavwadi APMC Sambhajinagar', 'Soybean', 'Grade A Clean', 4250, 4900, 4710),
            ('Solapur APMC', 'Pomegranate', 'Bhagwa (भगवा)', 7500, 14200, 11500),
            ('Pune APMC (Gultekdi)', 'Pomegranate', 'Bhagwa Export', 8000, 15500, 12400),
            ('Rahuri APMC', 'Cotton', 'Medium Staple', 6800, 7800, 7450),
            ('Kolhapur APMC', 'Wheat', 'Lokwan', 2500, 3100, 2880),
            ('Pune APMC (Gultekdi)', 'Wheat', 'Sharbati', 2800, 3600, 3250),
            ('Lasalgaon APMC', 'Maize', 'Yellow Desi', 2100, 2550, 2380),
            ('Pune APMC (Gultekdi)', 'Green Chilli', 'Jwala', 3200, 4400, 3850),
        ]

        for mkt_name, crp_name, var, mn, mx, mdl in prices_data:
            if mkt_name in markets_dict and crp_name in crops_dict:
                MarketPrice.objects.update_or_create(
                    market=markets_dict[mkt_name],
                    crop=crops_dict[crp_name],
                    variety=var,
                    reporting_date=today,
                    defaults={'min_price': mn, 'max_price': mx, 'modal_price': mdl}
                )

        # 6. Arrivals
        arrivals_data = [
            ('Lasalgaon APMC', 'Onion', 28500),
            ('Pune APMC (Gultekdi)', 'Onion', 18200),
            ('Pimpalgaon Baswant APMC', 'Onion', 21400),
            ('Pimpalgaon Baswant APMC', 'Tomato', 14500),
            ('Pune APMC (Gultekdi)', 'Tomato', 8900),
            ('Rahuri APMC', 'Soybean', 6400),
            ('Nagpur APMC (Kalamna)', 'Soybean', 9800),
            ('Solapur APMC', 'Pomegranate', 3200),
            ('Rahuri APMC', 'Cotton', 4100),
        ]

        for mkt_name, crp_name, qty in arrivals_data:
            if mkt_name in markets_dict and crp_name in crops_dict:
                MarketArrival.objects.update_or_create(
                    market=markets_dict[mkt_name],
                    crop=crops_dict[crp_name],
                    reporting_date=today,
                    defaults={'arrival_quantity': qty, 'unit': 'Quintals'}
                )

        self.stdout.write(self.style.SUCCESS(f'Successfully seeded {len(prices_data)} APMC market prices and arrivals.'))
