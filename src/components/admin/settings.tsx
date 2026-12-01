'use client'

import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { settingsSchema, type SettingsInput } from '@/lib/validations'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Loader2, Save, RefreshCw } from 'lucide-react'
import toast from 'react-hot-toast'

export function AdminSettings() {
  const [settings, setSettings] = useState<SettingsInput | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState('general')

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<SettingsInput>({
    resolver: zodResolver(settingsSchema),
  })

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/admin/settings')
      if (res.ok) {
        const data = await res.json()
        setSettings(data.settings)
        reset(data.settings)
      }
    } catch (error) {
      console.error('Failed to fetch settings:', error)
      toast.error('Failed to load settings')
    } finally {
      setLoading(false)
    }
  }

  const onSubmit = async (data: SettingsInput) => {
    setSaving(true)
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (res.ok) {
        toast.success('Settings saved successfully')
        fetchSettings()
      } else {
        const result = await res.json()
        toast.error(result.error || 'Failed to save settings')
      }
    } catch (error) {
      toast.error('Failed to save settings')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="animate-pulse space-y-6">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i}>
              <CardContent className="pt-6">
                <div className="h-4 bg-secondary-200 rounded w-1/4 mb-4" />
                <div className="h-10 bg-secondary-200 rounded w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-secondary-900">Settings</h1>
        <p className="text-secondary-600 mt-1">Configure platform settings</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="general">
            General
          </TabsTrigger>
          <TabsTrigger value="booking">
            Booking
          </TabsTrigger>
          <TabsTrigger value="security">
            Security
          </TabsTrigger>
        </TabsList>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-6">
          {/* General Tab */}
          <TabsContent value="general">
            <Card>
              <CardHeader>
                <CardTitle>General Settings</CardTitle>
                <CardDescription>Basic site configuration</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="siteName">Site Name</Label>
                    <Input
                      id="siteName"
                      {...register('siteName')}
                      error={errors.siteName?.message}
                    />
                    {errors.siteName && <p className="mt-1 text-sm text-red-600">{errors.siteName.message}</p>}
                  </div>
                  <div>
                    <Label htmlFor="siteTagline">Site Tagline</Label>
                    <Input
                      id="siteTagline"
                      {...register('siteTagline')}
                      error={errors.siteTagline?.message}
                    />
                    {errors.siteTagline && <p className="mt-1 text-sm text-red-600">{errors.siteTagline.message}</p>}
                  </div>
                  <div>
                    <Label htmlFor="contactEmail">Contact Email</Label>
                    <Input
                      id="contactEmail"
                      type="email"
                      {...register('contactEmail')}
                      error={errors.contactEmail?.message}
                    />
                    {errors.contactEmail && <p className="mt-1 text-sm text-red-600">{errors.contactEmail.message}</p>}
                  </div>
                  <div>
                    <Label htmlFor="emailFrom">From Email</Label>
                    <Input
                      id="emailFrom"
                      type="email"
                      {...register('emailFrom')}
                      error={errors.emailFrom?.message}
                    />
                    {errors.emailFrom && <p className="mt-1 text-sm text-red-600">{errors.emailFrom.message}</p>}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Booking Tab */}
          <TabsContent value="booking">
            <Card>
              <CardHeader>
                <CardTitle>Booking Configuration</CardTitle>
                <CardDescription>Manage booking system settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="demoBookingEnabled">Demo Booking Enabled</Label>
                    <div className="mt-2 flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="demoBookingEnabled"
                        checked={settings?.demoBookingEnabled ?? false}
                        onChange={(e) => {
                          setValue('demoBookingEnabled', e.target.checked)
                          setSettings((current) => current ? { ...current, demoBookingEnabled: e.target.checked } : current)
                        }}
                        className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="maxBookingDaysAhead">Max Days Ahead</Label>
                    <Input
                      id="maxBookingDaysAhead"
                      type="number"
                      min="1"
                      max="365"
                      {...register('maxBookingDaysAhead', { valueAsNumber: true })}
                      error={errors.maxBookingDaysAhead?.message}
                    />
                    {errors.maxBookingDaysAhead && <p className="mt-1 text-sm text-red-600">{errors.maxBookingDaysAhead.message}</p>}
                  </div>
                  <div>
                    <Label htmlFor="minBookingNoticeHours">Min Notice (Hours)</Label>
                    <Input
                      id="minBookingNoticeHours"
                      type="number"
                      min="0"
                      max="168"
                      {...register('minBookingNoticeHours', { valueAsNumber: true })}
                      error={errors.minBookingNoticeHours?.message}
                    />
                    {errors.minBookingNoticeHours && <p className="mt-1 text-sm text-red-600">{errors.minBookingNoticeHours.message}</p>}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security">
            <Card>
              <CardHeader>
                <CardTitle>Rate Limiting & Security</CardTitle>
                <CardDescription>Configure rate limiting and bot protection</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="rateLimitRequests">Rate Limit (Requests)</Label>
                    <Input
                      id="rateLimitRequests"
                      type="number"
                      min="1"
                      max="1000"
                      {...register('rateLimitRequests', { valueAsNumber: true })}
                      error={errors.rateLimitRequests?.message}
                    />
                    {errors.rateLimitRequests && <p className="mt-1 text-sm text-red-600">{errors.rateLimitRequests.message}</p>}
                  </div>
                  <div>
                    <Label htmlFor="rateLimitWindowMs">Rate Limit Window (ms)</Label>
                    <Input
                      id="rateLimitWindowMs"
                      type="number"
                      min="60000"
                      max="86400000"
                      {...register('rateLimitWindowMs', { valueAsNumber: true })}
                      error={errors.rateLimitWindowMs?.message}
                    />
                    {errors.rateLimitWindowMs && <p className="mt-1 text-sm text-red-600">{errors.rateLimitWindowMs.message}</p>}
                  </div>
                </div>

                <p className="border-t border-secondary-200 pt-6 text-sm text-secondary-500">
                  Service credentials are managed in your hosting account, not stored in website settings.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Save Button */}
          <div className="flex justify-end">
            <Button type="submit" className="w-full sm:w-auto" size="lg" loading={saving}>
              <Save className="h-4 w-4 mr-2" />
              {saving ? 'Saving...' : 'Save Settings'}
            </Button>
          </div>
        </form>
      </Tabs>
    </div>
  )
}
