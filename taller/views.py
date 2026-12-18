from django.shortcuts import render
from django.http import Http404
from django.db.models.deletion import ProtectedError

from taller.models import Cliente, CategoriaServicio, Vehiculo, OrdenTrabajo

from taller.serializers import (
    ClienteSerializer,
    CategoriaServicioSerializer,
    VehiculoSerializer,
    OrdenTrabajoSerializer
)

from rest_framework.response import Response
from rest_framework import status
from rest_framework.views import APIView

from django.contrib.auth.decorators import login_required
from django.views.decorators.cache import never_cache


# Create your views here.


# pagina de inicio

# pagina de inicio

@never_cache
@login_required(login_url='/login/')
def inicio(request):

    total_clientes = Cliente.objects.count()
    total_vehiculos = Vehiculo.objects.count()
    total_categorias = CategoriaServicio.objects.count()
    total_ordenes = OrdenTrabajo.objects.count()

    contexto = {
        'total_clientes': total_clientes,
        'total_vehiculos': total_vehiculos,
        'total_categorias': total_categorias,
        'total_ordenes': total_ordenes,
    }

    return render(request, 'inicio.html', contexto)


# clientes

class ClienteList(APIView):

    def get(self, request):
        clientes = Cliente.objects.all()
        serializer = ClienteSerializer(clientes, many=True)

        return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request):
        serializer = ClienteSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ClienteDetail(APIView):

    def get_object(self, pk):
        try:
            return Cliente.objects.get(pk=pk)
        except Cliente.DoesNotExist:
            raise Http404

    def get(self, request, pk):
        cliente = self.get_object(pk)
        serializer = ClienteSerializer(cliente)

        return Response(serializer.data, status=status.HTTP_200_OK)

    def put(self, request, pk):
        cliente = self.get_object(pk)
        serializer = ClienteSerializer(cliente, data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def patch(self, request, pk):
        cliente = self.get_object(pk)
        serializer = ClienteSerializer(
            cliente, data=request.data, partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        cliente = self.get_object(pk)

        try:
            cliente.delete()

            return Response(
                {'mensaje': 'Cliente eliminado correctamente'},
                status=status.HTTP_200_OK
            )

        except ProtectedError:
            return Response(
                {'error': 'El cliente tiene vehículos con órdenes de trabajo.'},
                status=status.HTTP_400_BAD_REQUEST
            )


# categorias 

class CategoriaServicioList(APIView):

    def get(self, request):
        categorias = CategoriaServicio.objects.all()

        activa = request.query_params.get('activa')

        if activa is not None:

            if activa.lower() == 'true':
                categorias = categorias.filter(activa=True)

            elif activa.lower() == 'false':
                categorias = categorias.filter(activa=False)

            else:
                return Response(
                    {'error': 'Debe ingresar true o false.'},
                    status=status.HTTP_400_BAD_REQUEST
                )

        serializer = CategoriaServicioSerializer(categorias, many=True)

        return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request):
        serializer = CategoriaServicioSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class CategoriaServicioDetail(APIView):

    def get_object(self, pk):
        try:
            return CategoriaServicio.objects.get(pk=pk)
        except CategoriaServicio.DoesNotExist:
            raise Http404

    def get(self, request, pk):
        categoria = self.get_object(pk)
        serializer = CategoriaServicioSerializer(categoria)

        return Response(serializer.data, status=status.HTTP_200_OK)

    def put(self, request, pk):
        categoria = self.get_object(pk)

        serializer = CategoriaServicioSerializer(
            categoria, data=request.data
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def patch(self, request, pk):
        categoria = self.get_object(pk)

        serializer = CategoriaServicioSerializer(
            categoria, data=request.data, partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        categoria = self.get_object(pk)

        try:
            categoria.delete()

            return Response(
                {'mensaje': 'Categoría eliminada correctamente'},
                status=status.HTTP_200_OK
            )

        except ProtectedError:
            return Response(
                {'error': 'La categoría tiene órdenes de trabajo asociadas.'},
                status=status.HTTP_400_BAD_REQUEST
            )


# vehiculos

class VehiculoList(APIView):

    def get(self, request):
        vehiculos = Vehiculo.objects.all()
        serializer = VehiculoSerializer(vehiculos, many=True)

        return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request):
        serializer = VehiculoSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class VehiculoDetail(APIView):

    def get_object(self, pk):
        try:
            return Vehiculo.objects.get(pk=pk)
        except Vehiculo.DoesNotExist:
            raise Http404

    def get(self, request, pk):
        vehiculo = self.get_object(pk)
        serializer = VehiculoSerializer(vehiculo)

        return Response(serializer.data, status=status.HTTP_200_OK)

    def put(self, request, pk):
        vehiculo = self.get_object(pk)
        serializer = VehiculoSerializer(vehiculo, data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def patch(self, request, pk):
        vehiculo = self.get_object(pk)

        serializer = VehiculoSerializer(
            vehiculo, data=request.data, partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        vehiculo = self.get_object(pk)

        try:
            vehiculo.delete()

            return Response(
                {'mensaje': 'Vehículo eliminado correctamente'},
                status=status.HTTP_200_OK
            )

        except ProtectedError:
            return Response(
                {'error': 'El vehículo tiene órdenes de trabajo asociadas.'},
                status=status.HTTP_400_BAD_REQUEST
            )


# ordenes de trabajo

class OrdenTrabajoList(APIView):

    def get(self, request):
        ordenes = OrdenTrabajo.objects.all()
        serializer = OrdenTrabajoSerializer(ordenes, many=True)

        return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request):
        serializer = OrdenTrabajoSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class OrdenTrabajoDetail(APIView):

    def get_object(self, pk):
        try:
            return OrdenTrabajo.objects.get(pk=pk)
        except OrdenTrabajo.DoesNotExist:
            raise Http404

    def get(self, request, pk):
        orden = self.get_object(pk)
        serializer = OrdenTrabajoSerializer(orden)

        return Response(serializer.data, status=status.HTTP_200_OK)

    def put(self, request, pk):
        orden = self.get_object(pk)
        serializer = OrdenTrabajoSerializer(orden, data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def patch(self, request, pk):
        orden = self.get_object(pk)

        serializer = OrdenTrabajoSerializer(
            orden, data=request.data, partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        orden = self.get_object(pk)
        orden.delete()

        return Response(
            {'mensaje': 'Orden de trabajo eliminada correctamente'},
            status=status.HTTP_200_OK
        )