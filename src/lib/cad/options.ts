/**
 * File formats offered in the CAD and 3D request form. Safe to import in client
 * components. `ar.detail` is shown on Arabic pages; labels are format names.
 */
export const fileFormats = [
  {
    value: "dwg",
    label: "DWG",
    detail: "2D drawings for AutoCAD",
    ar: { detail: "رسومات ثنائية الأبعاد لبرنامج AutoCAD" },
  },
  {
    value: "skp",
    label: "SKP",
    detail: "3D models for SketchUp",
    ar: { detail: "نماذج ثلاثية الأبعاد لبرنامج SketchUp" },
  },
  { value: "rfa", label: "RFA", detail: "Revit families", ar: { detail: "عائلات Revit" } },
  { value: "pdf", label: "PDF", detail: "Specification sheets", ar: { detail: "أوراق المواصفات" } },
] as const;

export type FileFormat = (typeof fileFormats)[number]["value"];
