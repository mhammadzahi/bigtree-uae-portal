/** File formats offered in the CAD and 3D request form. Safe to import in client components. */
export const fileFormats = [
  { value: "dwg", label: "DWG", detail: "2D drawings for AutoCAD" },
  { value: "skp", label: "SKP", detail: "3D models for SketchUp" },
  { value: "rfa", label: "RFA", detail: "Revit families" },
  { value: "pdf", label: "PDF", detail: "Specification sheets" },
] as const;

export type FileFormat = (typeof fileFormats)[number]["value"];
