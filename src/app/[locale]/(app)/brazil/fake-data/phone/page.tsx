import { getTranslations } from 'next-intl/server'
import { ApiUsage } from '@/components/api-usage'
import { Generator } from '@/components/generator'
import { ANY } from '@/components/generator-options'
import { HowItWorks } from '@/components/how-it-works'
import { initPage, toolMetadata } from '@/i18n/page'
import { STATE_CHOICES } from '@/utils/states'

export const generateMetadata = toolMetadata('phone')

export default async function PhoneGeneratorPage({
  params,
}: PageProps<'/[locale]/brazil/fake-data/phone'>) {
  await initPage(params)
  const t = await getTranslations('pages.phone')
  const tCommon = await getTranslations('common')
  const tApi = await getTranslations('apiUsage')

  return (
    <div className="w-full max-w-2xl space-y-8">
      <div className="space-y-3">
        <h1 className="text-2xl font-bold font-mono">{t('title')}</h1>

        <p className="text-muted-foreground text-balance">{t('intro')}</p>
      </div>

      <Generator
        name={t('name')}
        label={t('label')}
        pluralLabel={t('pluralLabel')}
        endpoint="/api/generators/phone"
        field="phone"
        options={[
          {
            type: 'toggle',
            name: 'type',
            label: t('type'),
            defaultValue: 'mobile',
            choices: [
              { value: 'mobile', label: t('mobile') },
              { value: 'landline', label: t('landline') },
            ],
          },
          {
            type: 'select',
            name: 'state',
            label: tCommon('state'),
            defaultValue: ANY,
            choices: [
              { value: ANY, label: tCommon('anyState') },
              ...STATE_CHOICES,
            ],
          },
          {
            type: 'boolean',
            name: 'formatted',
            label: tCommon('formatted'),
            defaultValue: true,
          },
        ]}
      />

      <HowItWorks items={t.raw('howItWorks')} />

      <ApiUsage
        name={t('apiName')}
        method="GET"
        path="/api/generators/phone"
        query={{ type: 'landline', state: 'SP', quantity: '2' }}
        parameters={[
          { name: 'type', description: t('apiType') },
          { name: 'state', description: tApi('stateOptional') },
          { name: 'formatted', description: tApi('formatted') },
          {
            name: 'quantity',
            description: tApi('quantity', { list: 'phones', single: 'phone' }),
          },
        ]}
        response={{ phones: ['(11) 3456-7890', '(19) 2718-0453'] }}
      />
    </div>
  )
}
