'use server'

import { query } from '@/lib/db'
import { revalidatePath } from 'next/cache'
import { Category } from '@/types'

export async function getCategories() {
  try {
    const { rows } = await query('SELECT * FROM testcategories ORDER BY name ASC')
    return { success: true, data: rows as Category[] }
  } catch (error) {
    console.error(error)
    return { success: false, error: 'Failed to fetch categories' }
  }
}

export async function createCategory(formData: FormData) {
  const name = formData.get('name') as string
  const description = formData.get('description') as string

  if (!name) return { success: false, error: 'Name is required' }

  try {
    await query(
      'INSERT INTO testcategories (name, description) VALUES ($1, $2)',
      [name, description]
    )
    revalidatePath('/testcategories')
    return { success: true }
  } catch (error) {
    console.error(error)
    return { success: false, error: 'Failed to create category' }
  }
}

export async function updateCategory(id: number | string, formData: FormData) {
  const name = formData.get('name') as string
  const description = formData.get('description') as string

  if (!name) return { success: false, error: 'Name is required' }

  try {
    await query(
      'UPDATE testcategories SET name = $1, description = $2 WHERE id = $3',
      [name, description, id]
    )
    revalidatePath('/testcategories')
    return { success: true }
  } catch (error) {
    console.error(error)
    return { success: false, error: 'Failed to update category' }
  }
}

export async function deleteCategory(id: number | string) {
  try {
    await query('DELETE FROM testcategories WHERE id = $1', [id])
    revalidatePath('/testcategories')
    return { success: true }
  } catch (error) {
    console.error(error)
    return { success: false, error: 'Failed to delete category' }
  }
}
