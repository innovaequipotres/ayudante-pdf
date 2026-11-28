"""Modelos de la exportación del PDF con los textos adaptados.

La exportación es stateless: recibe el texto final de uno o más bloques o
usa las ediciones guardadas en la DB, y devuelve el PDF con una capa visual
de reemplazo. No modifica la sesión ni guarda los textos enviados.
"""

from __future__ import annotations

from pydantic import BaseModel, Field, model_validator

__all__ = ["ExportEdit", "ExportRequest"]


class ExportEdit(BaseModel):
    """Texto final que se dibuja sobre un bloque del PDF."""

    block_id: str = Field(
        description="Identificador del bloque (``b1``, ``b2``, …).",
    )
    text: str = Field(
        description=(
            "Texto final del bloque. No puede quedar vacío después de quitar "
            "los espacios; máximo 8.000 caracteres."
        ),
        json_schema_extra={"maxLength": 8000},
    )


class ExportRequest(BaseModel):
    """Textos finales para aplicar sobre el PDF de una sesión.

    Puede enviar los edits en el payload (comportamiento original) o indicar
    ``use_saved_edits=true`` para usar los textos persistidos en la DB (BE-23).
    """

    edits: list[ExportEdit] | None = Field(
        default=None,
        description=(
            "Textos finales de los bloques. Obligatorio a menos que "
            "``use_saved_edits`` sea true."
        ),
    )
    use_saved_edits: bool = Field(
        default=False,
        description=(
            "Si es true, ignora el campo ``edits`` y usa las ediciones "
            "persistidas en la base de datos para este documento."
        ),
    )

    @model_validator(mode="after")
    def validate_export_mode(self) -> "ExportRequest":
        if self.use_saved_edits and self.edits:
            raise ValueError(
                "No se pueden enviar 'edits' en el payload cuando "
                "'use_saved_edits' es true."
            )
        if not self.use_saved_edits and (not self.edits or len(self.edits) == 0):
            raise ValueError(
                "Se requiere al menos un elemento en 'edits' a menos que "
                "'use_saved_edits' sea true."
            )
        return self