import { PrismaClient } from '@prisma/client'
import { CHECKLIST_TEMPLATES } from '../src/lib/checklist-templates'

const prisma = new PrismaClient()

// State definitions: code → display name
const STATES: Record<string, string> = {
  IN: 'India (Default)',
  MH: 'Maharashtra',
  GJ: 'Gujarat',
  KA: 'Karnataka',
  UP: 'Uttar Pradesh',
  DL: 'Delhi (NCT)',
  PB: 'Punjab',
}

async function main() {
  console.log('🔄 Seeding RERA compliance templates (additive)...\n')

  for (const [code, name] of Object.entries(STATES)) {
    // Upsert state – create only if not already present
    let state = await prisma.state.findUnique({ where: { code } })

    if (!state) {
      state = await prisma.state.create({ data: { code, name } })
      console.log(`  ✅ Created state: ${name} (${code})`)
    } else {
      console.log(`  ⏩ State already exists: ${name} (${code})`)
    }

    // Determine which template keys belong to this state
    // e.g. for "GJ" → ["GJ_default", "GJ_Surat"]
    const relevantKeys = Object.keys(CHECKLIST_TEMPLATES).filter(
      (key) => key.startsWith(`${code}_`)
    )

    if (relevantKeys.length === 0) {
      console.log(`     ℹ️  No template entries for ${code}, skipping.\n`)
      continue
    }

    for (const templateKey of relevantKeys) {
      const items = CHECKLIST_TEMPLATES[templateKey]
      // Derive a human-readable template name from the key
      // "GJ_default" → "Gujarat RERA Default", "GJ_Surat" → "Gujarat RERA – Surat"
      const isDefault = templateKey.endsWith('_default')
      const templateName = isDefault
        ? `${name} RERA Default`
        : `${name} RERA – ${templateKey.split('_').slice(1).join(' ')}`

      // Check if this template already exists for this state
      const existingTemplate = await prisma.complianceTemplate.findFirst({
        where: { stateId: state.id, name: templateName },
      })

      if (existingTemplate) {
        console.log(`     ⏩ Template already exists: "${templateName}"`)
        continue
      }

      // Create the template with its items
      await prisma.complianceTemplate.create({
        data: {
          stateId: state.id,
          name: templateName,
          frequency: 'ONCE',
          templateItems: {
            create: items.map((item) => ({
              name: item.label,
              authority: item.authority,
              isRequired: item.required,
            })),
          },
        },
      })

      console.log(
        `     ✅ Created template: "${templateName}" with ${items.length} items`
      )
    }

    console.log()
  }

  console.log('🎉 Seed complete!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
