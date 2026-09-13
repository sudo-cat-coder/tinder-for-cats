from django.db import models
from tinder_for_cats.user.models import *
# Create your models here.

class Match(models.Model):
    profile1 = models.ForeignKey(Profile ,null=True, on_delete=models.SET_NULL , related_name='match_profile1')
    profile2 = models.ForeignKey(Profile ,null=True ,on_delete=models.SET_NULL , related_name='match_profile2')
    isMatched = models.BooleanField(default=False)

    