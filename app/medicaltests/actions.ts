'use server'

import { query } from '@/lib/db'
import { revalidatePath } from 'next/cache'
import { MedicalTest } from '@/types'

export async function getTests() {
  try {
    const { rows } = await query(`
      SELECT 
        mt.id, 
        mt.name, 
        mt.normalmin, 
        mt.normalmax, 
        mt.idcategory,
        mt.iduom,
        tc.name as "categoryName",
        tc.description as "categoryDescription",
        u.name as "unitName",
        u.description as "unitDescription"
      FROM medicaltests mt
      LEFT JOIN testcategories tc ON mt.idcategory = tc.id
      LEFT JOIN uom u ON mt.iduom = u.id
      ORDER BY mt.name ASC
    `)
    
    // Transform data for client usage
    const data = rows.map(row => ({
      id: row.id,
      name: row.name,
      min: row.normalmin,
      max: row.normalmax,
      categoryId: row.idcategory,
      unitId: row.iduom,
      category: { id: row.idcategory, name: row.categoryName, description: row.categoryDescription },
      unit: { id: row.iduom, name: row.unitName, description: row.unitDescription }
    })) as MedicalTest[]
    
    return { success: true, data }
  } catch (error) {
    console.error(error)
    return { success: false, error: 'Failed to fetch tests' }
  }
}

export async function createTest(formData: FormData) {
  const name = formData.get('name') as string
  const categoryId = formData.get('categoryId') as string
  const unitId = formData.get('unitId') as string
  const min = parseFloat(formData.get('min') as string)
  const max = parseFloat(formData.get('max') as string)

  if (!name || !categoryId || !unitId) {
    return { success: false, error: 'Name, Category, and Unit are required' }
  }

  try {
    await query(
      'INSERT INTO medicaltests (name, idcategory, iduom, normalmin, normalmax) VALUES ($1, $2, $3, $4, $5)',
      [name, categoryId, unitId, min, max]
    )
    revalidatePath('/medicaltests')
    return { success: true }
  } catch (error) {
    console.error(error)
    return { success: false, error: 'Failed to create test' }
  }
}

export async function updateTest(id: number | string, formData: FormData) {
  const name = formData.get('name') as string
  const categoryId = formData.get('categoryId') as string
  const unitId = formData.get('unitId') as string
  const min = parseFloat(formData.get('min') as string)
  const max = parseFloat(formData.get('max') as string)

  if (!name || !categoryId || !unitId) {
    return { success: false, error: 'Name, Category, and Unit are required' }
  }

  try {
    await query(
      'UPDATE medicaltests SET name = $1, idcategory = $2, iduom = $3, normalmin = $4, normalmax = $5 WHERE id = $6',
      [name, categoryId, unitId, min, max, id]
    )
    revalidatePath('/medicaltests')
    return { success: true }
  } catch (error) {
    console.error(error)
    return { success: false, error: 'Failed to update test' }
  }
}

export async function deleteTest(id: number | string) {
  try {
    await query('DELETE FROM medicaltests WHERE id = $1', [id])
    revalidatePath('/medicaltests')
    return { success: true }
  } catch (error) {
    console.error(error)
    return { success: false, error: 'Failed to delete test' }
  }
}
