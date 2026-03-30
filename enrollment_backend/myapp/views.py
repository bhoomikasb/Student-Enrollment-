from rest_framework.generics import ListAPIView,CreateAPIView,UpdateAPIView,DestroyAPIView
from myapp.models import Student
from myapp.serializers import StudentSerializer
from rest_framework.response import Response

class createStudent(CreateAPIView):
    queryset=Student.objects.all()
    serializer_class=StudentSerializer

class viewStudent(ListAPIView):
    queryset=Student.objects.all()
    serializer_class=StudentSerializer

class updateStudent(UpdateAPIView):
    queryset=Student.objects.all()
    serializer_class=StudentSerializer

class deleteStudent(DestroyAPIView):
    queryset=Student.objects.all()
    serializer_class=StudentSerializer