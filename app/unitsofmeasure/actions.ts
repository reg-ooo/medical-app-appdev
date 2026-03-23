'use server'

import { query } from '@/lib/db'
import { revalidatePath } from 'next/cache'
import { Unit } from '@/types'

export async function getUnits() {
  try {
    const { rows } = await query('SELECT * FROM uom ORDER BY name ASC')
    return { success: true, data: rows as Unit[] }
  } catch (error) {
    console.error(error)
    return { success: false, error: 'Failed to fetch units' }
  }
}

export async function createUnit(formData: FormData) {
  const name = formData.get('name') as string
  const description = formData.get('description') as string

  if (!name) return { success: false, error: 'Name is required' }

  try {
    await query(
      'INSERT INTO uom (name, description) VALUES ($1, $2)',
      [name, description]
    )
    revalidatePath('/unitsofmeasure')
    return { success: true }
  } catch (error) {
    console.error(error)
    return { success: false, error: 'Failed to create unit' }
  }
}

export async function updateUnit(id: number | string, formData: FormData) {
  const name = formData.get('name') as string
  const description = formData.get('description') as string

  if (!name) return { success: false, error: 'Name is required' }

  try {
    await query(
      'UPDATE uom SET name = $1, description = $2 WHERE id = $3',
      [name, description, id]
    )
    revalidatePath('/unitsofmeasure')
    return { success: true }
  } catch (error) {
    console.error(error)
    return { success: false, error: 'Failed to update unit' }
  }
}

export async function deleteUnit(id: number | string) {
  try {
    await query('DELETE FROM uom WHERE id = $1', [id])
    revalidatePath('/unitsofmeasure')
    return { success: true }
  } catch (error) {
    console.error(error)
    return { success: false, error: 'Failed to delete unit' }
  }
}
