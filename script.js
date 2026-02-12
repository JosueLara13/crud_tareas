let tabla;

document.addEventListener("DOMContentLoaded", () => {
    cargarTareas();

    document.getElementById("formTarea").addEventListener("submit", function(e) {
        e.preventDefault();

        let titulo = document.getElementById("titulo").value;
        let descripcion = document.getElementById("descripcion").value;

        let formData = new FormData();
        formData.append("titulo", titulo);
        formData.append("descripcion", descripcion);

        fetch("insertar.php", {
            method: "POST",
            body: formData
        })
        .then(res => res.text())
        .then(data => {
            if (data.trim() === "ok") {
                Swal.fire("✅ Guardado", "La tarea fue registrada correctamente", "success");
                document.getElementById("formTarea").reset();
                recargarTabla();
            } else {
                Swal.fire("❌ Error", data, "error");
            }
        });
    });
});

function cargarTareas() {
    fetch("obtener.php")
        .then(res => res.json())
        .then(data => {
            let tbody = document.querySelector("#tablaTareas tbody");
            tbody.innerHTML = "";

            data.forEach(t => {
                tbody.innerHTML += `
                    <tr>
                        <td>${t.id}</td>
                        <td>${t.titulo}</td>
                        <td>${t.descripcion}</td>
                        <td>${t.fecha_creacion}</td>
                        <td>
                            <button class="btn btn-warning btn-sm" onclick="abrirModalEditar(${t.id}, '${t.titulo}', '${t.descripcion}')">
                                ✏️ Editar
                            </button>
                            <button class="btn btn-danger btn-sm" onclick="eliminarTarea(${t.id})">
                                🗑️ Eliminar
                            </button>
                        </td>
                    </tr>
                `;
            });

            if ($.fn.DataTable.isDataTable("#tablaTareas")) {
                $("#tablaTareas").DataTable().destroy();
            }

            tabla = $("#tablaTareas").DataTable({
                responsive: true,
                language: {
                    url: "https://cdn.datatables.net/plug-ins/1.13.7/i18n/es-ES.json"
                }
            });
        });
}

function recargarTabla() {
    cargarTareas();
}

function eliminarTarea(id) {
    Swal.fire({
        title: "¿Eliminar tarea?",
        text: "Esta acción no se puede deshacer",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar"
    }).then((result) => {
        if (result.isConfirmed) {

            let formData = new FormData();
            formData.append("id", id);

            fetch("eliminar.php", {
                method: "POST",
                body: formData
            })
            .then(res => res.text())
            .then(data => {
                if (data.trim() === "ok") {
                    Swal.fire("🗑️ Eliminado", "La tarea fue eliminada", "success");
                    recargarTabla();
                } else {
                    Swal.fire("❌ Error", data, "error");
                }
            });
        }
    });
}

function abrirModalEditar(id, titulo, descripcion) {
    document.getElementById("edit_id").value = id;
    document.getElementById("edit_titulo").value = titulo;
    document.getElementById("edit_descripcion").value = descripcion;

    let modal = new bootstrap.Modal(document.getElementById("modalEditar"));
    modal.show();
}

function guardarEdicion() {
    let id = document.getElementById("edit_id").value;
    let titulo = document.getElementById("edit_titulo").value;
    let descripcion = document.getElementById("edit_descripcion").value;

    let formData = new FormData();
    formData.append("id", id);
    formData.append("titulo", titulo);
    formData.append("descripcion", descripcion);

    fetch("editar.php", {
        method: "POST",
        body: formData
    })
    .then(res => res.text())
    .then(data => {
        if (data.trim() === "ok") {
            Swal.fire("✅ Actualizado", "La tarea fue editada correctamente", "success");
            recargarTabla();

            let modal = bootstrap.Modal.getInstance(document.getElementById("modalEditar"));
            modal.hide();
        } else {
            Swal.fire("❌ Error", data, "error");
        }
    });
}
