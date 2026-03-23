export type Unit = {
  id: number | string;
  name: string;
  description: string | null;
};

export type Category = {
  id: number | string;
  name: string;
  description: string | null;
};

export type MedicalTest = {
  id: number | string;
  name: string;
  categoryId: number | string;
  unitId: number | string;
  min: number;
  max: number;
  category?: Category;
  unit?: Unit;
  description?: string | null;
};
