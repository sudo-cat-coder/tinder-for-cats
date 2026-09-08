
from ...models import *
from rest_framework import serializers

class MatchSerialzer(serializers.ModelSerializer):

    profile1 = serializers.CharField(source='profile1.name')
    profile2= serializers.CharField(source='profile2.name')

    class Meta:
        model = Match
        fields = ['profile1' , 'profile2' , 'isMatched']
    