from rest_framework import generics
from rest_framework.status import *
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .serializer import *
from ...models import Match
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework.authentication import SessionAuthentication


class Matched(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated]
    authentication_classes = [JWTAuthentication, SessionAuthentication]
    serializer_class = MatchSerialzer
    queryset = Match.objects.all()
    
    
    def get_object(self):
        
        return Match.objects.all().exclude(profile1__user=self.request.user)
    def get(self,request):
        query = Match.objects.all()
        serializers = MatchSerialzer(query , many=True)
        return Response(serializers.data)
    
    def post(self,request):
        query = Match.objects.get_or_create(profile1=request.data['profile1'])
        serializer = MatchSerialzer(query , data=request.data , partial=True )
        if serializer.is_valid():
            serializer.save()
        return Response(serializer.data)
