from django.db import models
from ...tinder_for_cats.user.models import *
# Create your models here.

class Match(models.Model):
    profile1 = models.ForeignKey(Profile)
    profile2 = models.ForeignKey(Profile)
    isMatched = models.BooleanField(default=False)