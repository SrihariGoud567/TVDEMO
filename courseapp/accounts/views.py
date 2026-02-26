from django.shortcuts import render

# Create your views here.

#REGISTRATION API

from rest_framework.decorators import api_view
from rest_framework.response import Response
from .serializers import RegisterSerializer

@api_view(['POST'])
def register_user(request):
    serializer = RegisterSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response({"success": True, "message": "User Registered Successfully"})

    return Response(serializer.errors)


# LOGIN API

from django.contrib.auth import authenticate

@api_view(['POST'])
def login_user(request):

    username = request.data.get("username")
    password = request.data.get("password")

    user = authenticate(username=username, password=password)

    if user:
        return Response({"success": True, "message": "Login Successful"})
    else:
        return Response({"success": False, "message": "Invalid Credentials"})