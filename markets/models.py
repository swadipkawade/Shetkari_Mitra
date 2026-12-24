from django.db import models

class State(models.Model):
    name = models.CharField(max_length=100, unique=True)
    code = models.CharField(max_length=10, blank=True)
    marathi_name = models.CharField(max_length=100, blank=True)

    def __str__(self):
        return self.name

class District(models.Model):
    state = models.ForeignKey(State, on_delete=models.CASCADE, related_name='districts')
    name = models.CharField(max_length=100)
    marathi_name = models.CharField(max_length=100, blank=True)

    class Meta:
        unique_together = ('state', 'name')

    def __str__(self):
        return f"{self.name} ({self.state.name})"

class Taluka(models.Model):
    district = models.ForeignKey(District, on_delete=models.CASCADE, related_name='talukas')
    name = models.CharField(max_length=100)
    marathi_name = models.CharField(max_length=100, blank=True)

    class Meta:
        unique_together = ('district', 'name')

    def __str__(self):
        return f"{self.name}, {self.district.name}"

class Market(models.Model):
    name = models.CharField(max_length=200)
    marathi_name = models.CharField(max_length=200, blank=True)
    district = models.ForeignKey(District, on_delete=models.CASCADE, related_name='markets')
    taluka = models.ForeignKey(Taluka, on_delete=models.SET_NULL, null=True, blank=True, related_name='markets')
    address = models.TextField(blank=True)
    market_type = models.CharField(max_length=50, default='APMC Principal Yard')
    operating_days = models.CharField(max_length=100, default='Mon to Sat')
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.name} - {self.district.name}"

class Crop(models.Model):
    name = models.CharField(max_length=100, unique=True)
    marathi_name = models.CharField(max_length=100, blank=True)
    category = models.CharField(max_length=50, default='Vegetables')
    default_unit = models.CharField(max_length=20, default='₹/Quintal')
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.name} ({self.marathi_name})"

class MarketPrice(models.Model):
    market = models.ForeignKey(Market, on_delete=models.CASCADE, related_name='prices')
    crop = models.ForeignKey(Crop, on_delete=models.CASCADE, related_name='prices')
    variety = models.CharField(max_length=100, default='Regular / Common')
    reporting_date = models.DateField()
    min_price = models.DecimalField(max_digits=10, decimal_places=2)
    max_price = models.DecimalField(max_digits=10, decimal_places=2)
    modal_price = models.DecimalField(max_digits=10, decimal_places=2) # Most common auction price
    unit = models.CharField(max_length=20, default='₹/Quintal')
    source = models.CharField(max_length=100, default='AGMARKNET (DMI)')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('market', 'crop', 'variety', 'reporting_date')
        ordering = ['-reporting_date', 'modal_price']

    def __str__(self):
        return f"{self.crop.name} @ {self.market.name} ({self.reporting_date}): ₹{self.modal_price}/Q"

class MarketArrival(models.Model):
    market = models.ForeignKey(Market, on_delete=models.CASCADE, related_name='arrivals')
    crop = models.ForeignKey(Crop, on_delete=models.CASCADE, related_name='arrivals')
    reporting_date = models.DateField()
    arrival_quantity = models.DecimalField(max_digits=12, decimal_places=2)
    unit = models.CharField(max_length=20, default='Quintals')

    class Meta:
        unique_together = ('market', 'crop', 'reporting_date')

    def __str__(self):
        return f"{self.crop.name} Arrival: {self.arrival_quantity} {self.unit} @ {self.market.name}"
