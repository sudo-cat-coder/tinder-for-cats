from ...models import *
from rest_framework import serializers

class MatchSerialzer(serializers.ModelSerializer):

    class Meta:
        model = Match
        field = ['profile1' , 'profile2' ,'isMatched' ]