
from pydantic import BaseModel, Field


class Edge(BaseModel):
    source: str
    target: str
    weight: float = Field(ge=0)


class ShortestPathRequest(BaseModel):
    vertices: list[str]
    edges: list[Edge]
    start: str
    target: str
