
from rest_framework.status import *

from .serializer import *
from rest_framework.views import APIView , Response
from ...models import Match

class Matched(APIView):

    def post(self,request):
        query = Match.objects.get(profile1=request.user)
        serializers = MatchSerialzer(query , data=request.data)
        if request.user.is_anonymos:
            return Response({'message' : 'u r anon'})
        if serializers.is_valid():
            # serializers.initial_data['isMatched'] = True
            serializers.save()
            return Response(serializers.data , status=HTTP_201_CREATED)
        return Response(serializers.errors , HTTP_510_NOT_EXTENDED)