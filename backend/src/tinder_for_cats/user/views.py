from django.shortcuts import render , HttpResponse
# Create your views here.
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer


def hello(request):
    return HttpResponse("Hello World")




class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)

        # Add custom claims
        token['user_id'] = None
        token['id'] = user.id
        # ...

        return token