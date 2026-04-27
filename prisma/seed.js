const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  await prisma.templateItem.deleteMany()
  await prisma.complianceTemplate.deleteMany()
  await prisma.state.deleteMany()

  const mh = await prisma.state.create({
    data: {
      code: 'MH',
      name: 'Maharashtra',
    },
  })

  const pb = await prisma.state.create({
    data: {
      code: 'PB',
      name: 'Punjab',
    },
  })

  const mhTemplate = await prisma.complianceTemplate.create({
    data: {
      stateId: mh.id,
      name: 'MahaRERA Standard Template',
      frequency: 'quarterly',
      templateItems: {
        create: [
          { name: 'RERA Registration Certificate', isRequired: true },
          { name: 'Building Plan Approval', isRequired: true },
          { name: 'Fire NOC', isRequired: true },
          { name: 'Environmental Clearance', isRequired: true },
          { name: 'Quarterly RERA Progress Report', isRequired: true },
          { name: 'Commencement Certificate', isRequired: true },
        ],
      },
    },
  })

  const pbTemplate = await prisma.complianceTemplate.create({
    data: {
      stateId: pb.id,
      name: 'Punjab RERA Basic Template',
      frequency: 'quarterly',
      templateItems: {
        create: [
          { name: 'Punjab RERA Registration', isRequired: true },
          { name: 'PUDA Layout Approval', isRequired: true },
          { name: 'Fire Safety Certificate', isRequired: true },
          { name: 'Pollution Control Board NOC', isRequired: true },
        ],
      },
    },
  })

  console.log('Seeded States and Compliance Templates')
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
