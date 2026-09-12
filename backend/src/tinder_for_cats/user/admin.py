from django.contrib import admin
from .models import *
# Register your models here.

class ProfileAdmin(admin.ModelAdmin):
    
    fields = [ 'user'  ,  'gender']

    


class UserAdmin(admin.ModelAdmin):
    pass

class UserPrefrenceAdmin(admin.ModelAdmin):
    pass


admin.site.register(UserPreference , UserPrefrenceAdmin)
admin.site.register(Profile, ProfileAdmin)
admin.site.register(User, UserAdmin)