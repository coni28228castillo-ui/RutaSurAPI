from rest_framework import serializers
from taller.models import Cliente, CategoriaServicio, Vehiculo, OrdenTrabajo
import re


# SERIALIZER CLIENTE

class ClienteSerializer(serializers.ModelSerializer):

    class Meta:
        model = Cliente
        fields = '__all__'

    def validate_rut(self, value):
        value = value.replace('.', '').upper()

        if not re.fullmatch(r'[0-9]{7,8}-?[0-9K]', value):
            raise serializers.ValidationError(
                'El formato del RUT no es válido.'
            )

        value = value.replace('-', '')
        value = value[:-1] + '-' + value[-1]

        clientes = Cliente.objects.filter(rut=value)

        if self.instance:
            clientes = clientes.exclude(pk=self.instance.pk)

        if clientes.exists():
            raise serializers.ValidationError(
                'El RUT ya se encuentra registrado.'
            )

        return value


# SERIALIZER CATEGORIA SERVICIO

class CategoriaServicioSerializer(serializers.ModelSerializer):

    class Meta:
        model = CategoriaServicio
        fields = '__all__'


# SERIALIZER VEHICULO

class VehiculoSerializer(serializers.ModelSerializer):

    nombre_propietario = serializers.CharField(
        source='propietario.nombre',
        read_only=True
    )

    class Meta:
        model = Vehiculo
        fields = '__all__'

    def validate_anio(self, value):

        if value < 1960 or value > 2027:
            raise serializers.ValidationError(
                'El año debe estar entre 1960 y 2027.'
            )

        return value

    def validate_patente(self, value):

        value = value.upper()

        if not re.fullmatch(r'[A-Z0-9]{6,10}', value):
            raise serializers.ValidationError(
                'La patente debe tener entre 6 y 10 caracteres alfanuméricos.'
            )

        vehiculos = Vehiculo.objects.filter(patente=value)

        if self.instance:
            vehiculos = vehiculos.exclude(pk=self.instance.pk)

        if vehiculos.exists():
            raise serializers.ValidationError(
                'La patente ya se encuentra registrada.'
            )

        return value


# SERIALIZER ORDEN DE TRABAJO

class OrdenTrabajoSerializer(serializers.ModelSerializer):

    patente = serializers.CharField(
        source='vehiculo.patente',
        read_only=True
    )

    nombre_categoria = serializers.CharField(
        source='categoria.nombre',
        read_only=True
    )

    class Meta:
        model = OrdenTrabajo
        fields = '__all__'

    def validate_costo_total(self, value):

        if value <= 0:
            raise serializers.ValidationError(
                'El costo total debe ser mayor a cero.'
            )

        return value

    def validate(self, data):

        categoria = data.get('categoria')
        estado = data.get('estado')
        diagnostico = data.get('diagnostico', '')

        if self.instance:
            categoria = data.get('categoria', self.instance.categoria)
            estado = data.get('estado', self.instance.estado)
            diagnostico = data.get('diagnostico', self.instance.diagnostico)

        if categoria and not categoria.activa:
            raise serializers.ValidationError({
                'categoria': 'No se puede utilizar una categoría inactiva.'
            })

        if estado == 'FINALIZADA' and len(diagnostico.strip()) < 15:
            raise serializers.ValidationError({
                'diagnostico': 'El diagnóstico debe tener al menos 15 caracteres para finalizar la orden.'
            })

        return data