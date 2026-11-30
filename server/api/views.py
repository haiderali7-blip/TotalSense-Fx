from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.http import HttpResponse
from .serializers import Serializer
from .ai_pipeline import fx_analyze

# Create your views here.
def homeView(request):
    return HttpResponse("Welcome to TotalSense Fx Backend API is running successfully!")

@api_view(["POST"])    
def chat(request):
    serializer = Serializer(data=request.data)
    if serializer.is_valid():
        prompt_text = serializer.validated_data.get("prompt")
        fx_response= fx_analyze(prompt_text)
        return Response(
          {
            "analyzed_report": fx_response
          },
          status =status.HTTP_200_OK
        )
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST) 
    