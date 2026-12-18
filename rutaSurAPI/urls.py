"""
URL configuration for rutaSurAPI project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from taller.views import *
from django.contrib.auth.views import LoginView, LogoutView

urlpatterns = [

    # PAGINA PRINCIPAL
    path('', inicio, name='inicio'),

    # INICIO DE SESION
    path('login/', LoginView.as_view(
        template_name='login.html',
        next_page='/'
    ), name='login'),

    # CIERRE DE SESION
    path('logout/', LogoutView.as_view(
        next_page='/login/'
    ), name='logout'),

    # ADMINISTRACION
    path('admin/', admin.site.urls),

    # CLIENTES
    path('api/clientes/', ClienteList.as_view(),
        name='cliente_list'),

    path('api/clientes/<int:pk>/', ClienteDetail.as_view(),
        name='cliente_detail'),

    # CATEGORIAS
    path('api/categorias/', CategoriaServicioList.as_view(),
        name='categoria_list'),

    path('api/categorias/<int:pk>/', CategoriaServicioDetail.as_view(),
        name='categoria_detail'),

    # VEHICULOS
    path('api/vehiculos/', VehiculoList.as_view(),
        name='vehiculo_list'),

    path('api/vehiculos/<int:pk>/', VehiculoDetail.as_view(),
        name='vehiculo_detail'),

    # ORDENES DE TRABAJO
    path('api/ordenes/', OrdenTrabajoList.as_view(),
        name='orden_list'),

    path('api/ordenes/<int:pk>/', OrdenTrabajoDetail.as_view(),
        name='orden_detail'),

]

