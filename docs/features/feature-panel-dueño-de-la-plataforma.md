# Panel del dueño de la plataforma

## Resumen

El dueño de la plataforma dispone de una superficie administrativa global para
consultar el estado general del marketplace y acceder a las funciones que
afectan a todas las tiendas.

El acceso administrativo se identifica mediante el campo `is_admin` de la
cuenta autenticada. Actualmente existen funciones administrativas funcionales
para categorías y para la comisión global, pero todavía no existe un panel
global dedicado con un overview, contadores o un listado administrativo de
tiendas.

El alcance confirmado para esta feature comprende:

- Un overview con el total de cuentas registradas en `users`.
- Un overview con el total de tiendas creadas en `stores`.
- Un listado global de tiendas con propietario, título, subdominio y fecha de
  creación.
- El acceso a la administración de categorías existente.
- El acceso a la configuración de comisión global existente.
- Una opción visual para reseñas, sin funcionalidad de moderación.

Los pedidos, las reseñas funcionales y la selección de productos o tiendas
destacadas se mantienen aplazados por las dependencias indicadas en este
documento.

## Requisitos

| ID  | Requisito                                                                                           | Estado                                | Evidencia y alcance                                                                                                                                                                                                                                                                |
| --- | --------------------------------------------------------------------------------------------------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| R1  | Una cuenta con `is_admin = true` puede acceder al panel global.                                   | Parcial                               | `User::isAdmin()`, el cast booleano de `is_admin`, la ability `administer-platform` y las policies administrativas ya existen. No hay todavía una ruta o página única del panel global.                                                                                   |
| R2  | Una cuenta que no sea administradora no puede acceder ni modificar funciones administrativas.       | Implementado para módulos existentes | Las policies de categorías y configuración global rechazan usuarios normales. `CategoryTest.php`, `PlatformSettingTest.php` y `AdminAuthorizationTest.php` cubren estos casos. Falta aplicar la misma entrada a un panel global nuevo.                                     |
| R3  | El overview muestra el total de cuentas registradas.                                                | Pendiente                             | No existe todavía una página administrativa que consulte o muestre el total de `users`.                                                                                                                                                                                        |
| R4  | El overview muestra el total de tiendas creadas.                                                    | Pendiente                             | `Store` y su relación con `User` existen, pero no hay un contador administrativo de `stores`.                                                                                                                                                                               |
| R5  | El administrador puede consultar tiendas con propietario, título, subdominio y fecha de creación. | Pendiente                             | Existe el modelo `Store`, la relación `Store::user()` y la administración de la tienda propia, pero no un listado global de tiendas.                                                                                                                                         |
| R6  | El administrador puede acceder a la administración de categorías.                                 | Implementado                          | El CRUD está disponible en `admin/categories` y está protegido por `CategoryPolicy`.                                                                                                                                                                                         |
| R7  | El administrador puede configurar la comisión global.                                              | Implementado                          | `platform_settings` contiene `commission_percentage`; la pantalla `admin/settings` permite consultar y actualizar el valor con autorización y validación. El contexto inicial menciona `comission_percentage`, pero el nombre implementado es `commission_percentage`. |
| R8  | El panel muestra una opción de reseñas sin implementar su funcionalidad.                          | Pendiente, solo visual                | No se ha localizado una opción administrativa de reseñas en la navegación actual. La opción deberá ser claramente visual y no deberá crear modelos, rutas ni acciones de moderación.                                                                                        |
| R9  | El administrador puede consultar o administrar pedidos.                                             | Aplazado                              | Todavía no existen productos, compras ni pedidos. No se agregará una pantalla simulada que presente datos inexistentes como reales.                                                                                                                                              |
| R10 | El administrador puede seleccionar tiendas y productos destacados.                                  | Aplazado                              | La selección se mantiene fuera del alcance confirmado. La selección de productos depende además de que exista el catálogo de productos.                                                                                                                                        |
| R11 | El panel ofrece una visión global sin limitarse a la tienda del administrador.                     | Parcial                               | Las categorías y la comisión son información global. El panel global, sus contadores y el listado transversal de tiendas aún no están implementados.                                                                                                                          |

### Alcance implementable ahora

- Crear la superficie global del panel reutilizando el layout administrativo
  existente. Todas las rutas actuales y nuevas deberán quedar dentro del grupo de rutas destinadas al admin en /admin/
- Proteger la entrada mediante la capacidad administrativa ya representada por
  `is_admin`.
- Mostrar los totales de `users` y `stores`.
- Mostrar el listado de tiendas con propietario, título, subdominio y fecha de
  creación.
- Mantener enlaces funcionales hacia `admin/categories` y
  `admin/settings`, sin duplicar sus formularios ni su persistencia.
- Agregar una opción visual de reseñas sin comportamiento funcional.
- Cubrir el acceso, la consulta global y los estados importantes con pruebas de
  feature.

### Alcance que no debe agregarse ahora

- Pedidos, compras, checkout o pagos.
- Moderación real de reseñas.
- Selección real de productos o tiendas destacadas.
- Suspensión o desactivación de tiendas, salvo que se confirme como una
  ampliación independiente del alcance.
- Nuevos paquetes o una solución externa de roles y permisos.

## Criterios de aceptación

| ID  | Criterio                                                                                                                          | Estado actual o prueba esperada                                                                                                                                   |
| --- | --------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A1  | Una persona visitante que intenta acceder a una función administrativa es redirigida al login.                                   | Cubierto para categorías y configuración global por `CategoryTest.php` y `PlatformSettingTest.php`. Debe cubrirse también para la nueva entrada del panel. |
| A2  | Una persona autenticada con `is_admin = false` recibe una respuesta prohibida al acceder o modificar funciones administrativas. | Cubierto para categorías y configuración global. Debe cubrirse para el overview y el listado global.                                                            |
| A3  | Una persona autenticada con `is_admin = true` puede abrir el panel global.                                                      | Pendiente de la nueva ruta y página. La ability `administer-platform` y las policies existentes ya reconocen esta condición.                                  |
| A4  | El overview muestra el total actual de cuentas registradas en `users`.                                                          | Pendiente. Debe probarse con una cantidad conocida de usuarios.                                                                                                   |
| A5  | El overview muestra el total actual de tiendas creadas en `stores`.                                                             | Pendiente. Debe probarse con usuarios con y sin tienda.                                                                                                           |
| A6  | El listado global muestra cada tienda con propietario, título, subdominio y fecha de creación.                                  | Pendiente. Debe probarse que los datos provienen de la tienda y de su propietario, no de valores estáticos.                                                      |
| A7  | El listado global no queda limitado a la tienda del administrador.                                                                | Pendiente. Debe probarse con varias tiendas pertenecientes a distintos usuarios.                                                                                  |
| A8  | El enlace de categorías abre el CRUD existente y sus operaciones conservan la autorización actual.                              | Cubierto por `CategoryTest.php`.                                                                                                                                |
| A9  | El enlace de comisión abre la configuración global existente y un administrador puede actualizarla.                             | Cubierto por `PlatformSettingTest.php`.                                                                                                                         |
| A10 | La navegación muestra una opción de reseñas como elemento visual pendiente, sin ejecutar acciones de moderación.              | Pendiente de la opción visual. No debe existir una prueba de persistencia porque no se implementará esa funcionalidad en esta feature.                          |
| A11 | El panel no presenta pedidos, compras, productos destacados o tiendas destacadas como funcionalidades disponibles.                | Aplazado y debe mantenerse fuera de la implementación actual.                                                                                                    |

## Implementación existente y cobertura de pruebas

### Implementado

- `users.is_admin` identifica la capacidad administrativa.
- `User` convierte `is_admin` a booleano y expone `isAdmin()`.
- `AppServiceProvider` define la ability `administer-platform`.
- `CategoryPolicy` limita el CRUD de categorías a administradores.
- `CategoryController` implementa listado, creación, actualización y
  eliminación de categorías.
- Las rutas y páginas de categorías están disponibles bajo `admin/categories`.
- `PlatformSetting` representa el registro global de configuración.
- `platform_settings.commission_percentage` almacena la comisión global. El
  registro global utiliza el identificador definido por el modelo y la
  migración.
- `PlatformSettingPolicy`, `UpdatePlatformSettingRequest` y
  `PlatformSettingController` protegen, validan y actualizan la comisión.
- La configuración global está disponible bajo `admin/settings`.
- `Store` pertenece a un `User` mediante `user_id` y ya permite crear una única
  tienda por cuenta.
- `StoreTest.php` cubre la creación, la relación con el propietario, la
  actualización de la tienda propia y el rechazo de acceso a otra tienda.

### Parcial

- `CreatorDashboardLayout` reutiliza una navegación común y agrega enlaces de
  categorías y configuración para usuarios cuyo `auth.user.is_admin` es
  verdadero.
- Las rutas administrativas existentes están dentro del middleware `auth` y
  además autorizan cada acción mediante policies o `Gate`, pero no existe una
  entrada única para el panel del dueño.
- El dashboard actual es el panel del proveedor y no debe confundirse con el
  overview global. Sus métricas y productos de ejemplo no representan datos
  administrativos globales.
- Existe autorización administrativa para algunas funciones, pero todavía no
  hay un listado transversal de tiendas ni una pantalla de gestión de
  proveedores.

### Pendiente

- Ruta y página del panel global.
- Contadores de usuarios y tiendas.
- Listado administrativo de tiendas con propietario, título, subdominio y fecha
  de creación.
- Opción visual de reseñas.
- Pruebas específicas del panel global.

### Pruebas existentes relacionadas

- `tests/Feature/AdminAuthorizationTest.php`
  - Comprueba que solo usuarios marcados como administradores reciben la
    ability `administer-platform`.
  - Comprueba que un administrador puede actualizar una tienda ajena desde el
    contexto global.
  - Comprueba que un usuario normal no puede hacerlo.
- `tests/Feature/CategoryTest.php`
  - Comprueba acceso de invitados y autorización de usuarios normales.
  - Comprueba listado, creación, actualización y eliminación de categorías.
  - Comprueba las abilities de `CategoryPolicy`.
- `tests/Feature/PlatformSettingTest.php`
  - Comprueba acceso de invitados y usuarios normales.
  - Comprueba el renderizado de la comisión global.
  - Comprueba actualización, validación de rango y precisión decimal.
  - Comprueba las abilities de `PlatformSettingPolicy`.
- `tests/Feature/StoreTest.php`
  - Comprueba creación de tiendas, unicidad por usuario y datos del propietario.
  - Comprueba autorización sobre la tienda propia y rechazo de otra tienda.

No se encontraron documentos individuales dedicados a categorías, comisión,
reseñas, pedidos o elementos destacados en `docs/features/`. Los documentos
individuales disponibles y relacionados son los de registro e inicio de
sesión, creación y administración de tienda y panel del proveedor.

## Preguntas pendientes

- ¿Cuál será la ruta y el nombre de la pantalla de entrada del panel global?
  Las rutas actuales de categorías y configuración no definen por sí mismas un
  overview.
- ¿El listado de tiendas requerirá ordenamiento, paginación o búsqueda, o será
  inicialmente un listado simple?
- ¿La consulta de tiendas debe incluir únicamente los campos indicados o
  también debe mostrar estado administrativo cuando exista esa decisión?
- ¿La administración de suspensión o desactivación de tiendas se desarrollará
  dentro de una feature posterior? La especificación general la menciona, pero
  no forma parte del alcance confirmado de este documento.
- ¿Dónde debe aparecer la opción visual de reseñas y qué etiqueta debe usar?
- ¿La futura moderación de reseñas dependerá de la existencia de compras
  confirmadas, como indica la especificación general?
- ¿En qué feature se definirá la selección manual de tiendas destacadas y qué
  campos o estados necesitará?
- ¿La selección de productos destacados se implementará junto con productos y
  marketplace, o en una feature administrativa posterior?

Estas preguntas no bloquean la documentación del alcance confirmado, pero
deben resolverse antes de implementar las partes correspondientes.

## Pasos de implementación

1. **Definir la entrada del panel global sin duplicar las superficies existentes.**
   Confirmar la ruta y reutilizar el layout administrativo neo-brutalista. La
   entrada debe permitir el acceso únicamente a cuentas con `is_admin = true`.

   **Tests**

   - `[Nuevo]` Un visitante es redirigido al login.
   - `[Nuevo]` Un usuario normal recibe `403`.
   - `[Nuevo]` Un administrador puede renderizar la página del panel.
2. **Agregar el overview global.** Consultar y mostrar el total de cuentas de
   `users` y el total de tiendas de `stores`. Los valores deben proceder de la
   persistencia y no de datos de ejemplo.

   **Tests**

   - `[Nuevo]` El overview muestra el total de usuarios existente.
   - `[Nuevo]` El overview muestra el total de tiendas existente.
   - `[Nuevo]` Los totales cambian cuando se agregan usuarios o tiendas en el
     escenario de prueba.
3. **Agregar el listado global de tiendas.** Consultar las tiendas junto con
   sus propietarios y exponer únicamente los campos confirmados: propietario,
   título, subdominio y fecha de creación.

   **Tests**

   - `[Nuevo]` El administrador ve tiendas de varios propietarios.
   - `[Nuevo]` Cada fila contiene el propietario correcto, título, subdominio y
     fecha de creación.
   - `[Nuevo]` Un usuario normal no puede consultar el listado.
4. **Integrar las funciones existentes.** Enlazar categorías con
   `admin/categories` y comisión con `admin/settings`. No crear un segundo CRUD
   ni mover la persistencia existente.

   **Tests**

   - `[Regresión]` Las pruebas existentes de `CategoryTest.php` continúan
     pasando.
   - `[Regresión]` Las pruebas existentes de `PlatformSettingTest.php`
     continúan pasando.
5. **Agregar la opción visual de reseñas.** Mostrarla como una opción pendiente
   o no disponible, sin rutas de gestión, modelos, migraciones ni acciones de
   moderación.

   **Tests**

   - `[Nuevo]` La opción aparece en la navegación administrativa, si se decide
     incluirla en la primera versión visual.
   - `[Regresión]` La opción no crea ni modifica registros de reseñas.
6. **Mantener fuera las dependencias aplazadas.** No agregar pedidos, compras,
   productos destacados, tiendas destacadas ni moderación real hasta que sus
   entidades y features relacionadas estén definidas.

   **Tests**

   - `[Regresión]` El panel no muestra métricas de pedidos o ventas como datos
     reales mientras esas entidades no existan.
   - `[Pendiente productos y compras]` Cubrir pedidos cuando exista el modelo
     de compras y su flujo confirmado.

## Trabajo aplazado y dependencias

- **Pedidos y compras:** aplazados porque todavía no existen productos,
  compras, pagos ni pedidos como entidades funcionales.
- **Productos destacados:** aplazados hasta que exista el catálogo de productos
  y se defina el flujo de selección manual.
- **Tiendas destacadas:** aplazadas hasta que se defina el flujo administrativo
  de selección y su representación en el marketplace.
- **Reseñas y moderación:** la feature actual solo reserva una opción visual.
  Crear, validar, aprobar, rechazar o eliminar reseñas depende de compras
  confirmadas y de la feature de reseñas correspondiente.
- **Suspensión y desactivación de tiendas:** mencionadas en `docs/spec.md`, pero
  no confirmadas como parte del alcance implementable de este documento.
  Requieren definir estados y el comportamiento de acceso privado y público.
- **Gestión avanzada de proveedores:** el alcance actual requiere mostrar el
  propietario en el listado de tiendas, pero no define un CRUD independiente
  de usuarios o proveedores.
- **Pagos y distribución de ingresos:** no se implementan como parte del panel;
  la comisión solo se configura mediante el flujo existente.

## Fuentes

- `AGENTS.md`
- `docs/spec.md`, §§3.1-3.3, 4, 6, 9, 11, 12, 13, 15, 16 y 17
- `docs/technical.md`, §§2-7, 11, 14-17
- `docs/features.md`, §§1-8, 13-15
- `docs/features/feature-registration-and-login.md`
- `docs/features/feature-store-creation-and-management.md`
- `docs/features/feature-panel-del-proveedor.md`
- `app/Models/User.php`
- `app/Models/Store.php`
- `app/Models/Category.php`
- `app/Models/PlatformSetting.php`
- `database/migrations/2026_12_05_184904_add_is_admin_to_users_table.php`
- `database/migrations/2026_10_27_003942_create_stores_table.php`
- `database/migrations/2026_12_10_140543_create_platform_settings_table.php`
- `app/Http/Controllers/Admin/CategoryController.php`
- `app/Http/Controllers/Admin/PlatformSettingController.php`
- `app/Providers/AppServiceProvider.php`
- `routes/web.php`
- `resources/js/layouts/creator-dashboard-layout.tsx`
- `resources/js/pages/admin/categories/index.tsx`
- `resources/js/pages/admin/settings/edit.tsx`
- `tests/Feature/AdminAuthorizationTest.php`
- `tests/Feature/CategoryTest.php`
- `tests/Feature/PlatformSettingTest.php`
- `tests/Feature/StoreTest.php`
