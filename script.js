
$(document).ready(function(){
    function filtrarTabela() {
        var nome = $("#filtroNome").val().toLowerCase();
        var curso = $("#filtroCurso").val().toLowerCase();
        $("#tabelaAprovados tbody tr").filter(function() {
            var textoNome = $(this).find("td:nth-child(1)").text().toLowerCase();
            var textoCurso = $(this).find("td:nth-child(2)").text().toLowerCase();
            var matchNome = textoNome.indexOf(nome) > -1;
            var matchCurso = (curso === "") || (textoCurso === curso);

            $(this).toggle(matchNome && matchCurso);
        });
    }
    $("#filtroNome").on("keyup", filtrarTabela);
    $("#filtroCurso").on("change", filtrarTabela);
});