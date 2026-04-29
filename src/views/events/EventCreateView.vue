<template>
  <div class="create-view">
    <PageHeader title="Create Event" subtitle="Set up a new beach volleyball tournament event">
      <template #back>
        <router-link to="/events" class="back-link">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
          Back to Events
        </router-link>
      </template>
    </PageHeader>

    <div class="create-view__layout">
      <BaseCard title="Event Details" subtitle="Fill in the information about your event">
        <form @submit.prevent="handleSubmit" class="form">
          <div class="form__row">
            <div class="form__field">
              <label class="form__label">Event Name <span class="form__required">*</span></label>
              <input v-model="form.name" class="form__input" :class="{ 'form__input--error': errors.name }" placeholder="e.g. Rio Beach Open 2026" />
              <span v-if="errors.name" class="form__error">{{ errors.name }}</span>
            </div>
          </div>

          <div class="form__row">
            <div class="form__field">
              <label class="form__label">Description</label>
              <textarea v-model="form.description" class="form__textarea" rows="3" placeholder="Describe the event..." />
            </div>
          </div>

          <div class="form__section-title">Location</div>
          <div class="form__row form__row--2">
            <div class="form__field">
              <label class="form__label">Venue</label>
              <input v-model="form.location.venue" class="form__input" placeholder="e.g. Praia de Copacabana" />
            </div>
            <div class="form__field">
              <label class="form__label">City <span class="form__required">*</span></label>
              <input v-model="form.location.city" class="form__input" :class="{ 'form__input--error': errors.city }" placeholder="e.g. Rio de Janeiro" />
              <span v-if="errors.city" class="form__error">{{ errors.city }}</span>
            </div>
          </div>

          <div class="form__row form__row--2">
            <div class="form__field">
              <label class="form__label">State <span class="form__required">*</span></label>
              <input v-model="form.location.state" class="form__input" :class="{ 'form__input--error': errors.state }" placeholder="e.g. RJ" maxlength="2" />
              <span v-if="errors.state" class="form__error">{{ errors.state }}</span>
            </div>
            <div class="form__field">
              <label class="form__label">Country</label>
              <input v-model="form.location.country" class="form__input" placeholder="Brasil" />
            </div>
          </div>

          <div class="form__section-title">Dates</div>
          <div class="form__row form__row--2">
            <div class="form__field">
              <label class="form__label">Start Date <span class="form__required">*</span></label>
              <input v-model="form.startDate" type="date" class="form__input" :class="{ 'form__input--error': errors.startDate }" />
              <span v-if="errors.startDate" class="form__error">{{ errors.startDate }}</span>
            </div>
            <div class="form__field">
              <label class="form__label">End Date <span class="form__required">*</span></label>
              <input v-model="form.endDate" type="date" class="form__input" :class="{ 'form__input--error': errors.endDate }" />
              <span v-if="errors.endDate" class="form__error">{{ errors.endDate }}</span>
            </div>
          </div>

          <div class="form__row">
            <div class="form__field">
              <label class="form__label">Status</label>
              <select v-model="form.status" class="form__select">
                <option value="future">Future</option>
                <option value="registration_open">Registration Open</option>
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
                <option value="canceled">Canceled</option>
              </select>
            </div>
          </div>

          <div v-if="submitError" class="form__submit-error">{{ submitError }}</div>
          <div v-if="success" class="form__success">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
            Event created successfully!
          </div>

          <div class="form__actions">
            <router-link to="/events">
              <BaseButton variant="secondary" type="button">Cancel</BaseButton>
            </router-link>
            <BaseButton variant="coral" type="submit" :loading="submitting">
              Create Event
            </BaseButton>
          </div>
        </form>
      </BaseCard>

      <div class="create-view__preview">
        <BaseCard title="Preview">
          <div class="preview-card" :style="{ background: 'linear-gradient(135deg, #0D3B66, #EE964B)' }">
            <div class="preview-card__name">{{ form.name || 'Event Name' }}</div>
            <div class="preview-card__location">{{ form.location.city || 'City' }}, {{ form.location.state || 'ST' }}</div>
            <div class="preview-card__dates">
              {{ form.startDate ? formatDate(form.startDate) : 'Start' }} –
              {{ form.endDate ? formatDate(form.endDate) : 'End' }}
            </div>
          </div>
        </BaseCard>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import PageHeader from '@/components/ui/PageHeader.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { eventsService } from '@/services/eventsService'
import type { CreateEventDto, EventStatus } from '@/types'

const router = useRouter()
const submitting = ref(false)
const submitError = ref<string | null>(null)
const success = ref(false)

const form = reactive<CreateEventDto>({
  name: '',
  description: '',
  location: { city: '', state: '', country: 'Brasil', venue: '' },
  startDate: '',
  endDate: '',
  status: 'future',
})

const errors = reactive<Record<string, string>>({})

function validate(): boolean {
  Object.keys(errors).forEach(k => delete (errors as Record<string, string>)[k])
  if (!form.name.trim()) errors.name = 'Event name is required'
  if (!form.location.city.trim()) errors.city = 'City is required'
  if (!form.location.state.trim()) errors.state = 'State is required'
  if (!form.startDate) errors.startDate = 'Start date is required'
  if (!form.endDate) errors.endDate = 'End date is required'
  if (form.startDate && form.endDate && form.startDate > form.endDate) {
    errors.endDate = 'End date must be after start date'
  }
  return Object.keys(errors).length === 0
}

async function handleSubmit() {
  if (!validate()) return
  submitting.value = true
  submitError.value = null
  try {
    const event = await eventsService.create(form)
    success.value = true
    setTimeout(() => router.push(`/events/${event.id}`), 1000)
  } catch {
    submitError.value = 'Failed to create event. Please try again.'
  } finally {
    submitting.value = false
  }
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
}
</script>

<style scoped>
.create-view { animation: fadeIn 0.3s ease; }

.back-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  font-size: var(--font-size-sm);
  color: var(--color-muted);
  transition: color var(--transition-fast);
}
.back-link:hover { color: var(--color-coral); }

.create-view__layout {
  display: grid;
  grid-template-columns: 1fr 280px;
  gap: var(--space-6);
  align-items: start;
}

.form { display: flex; flex-direction: column; gap: var(--space-5); }

.form__row { display: flex; flex-direction: column; gap: var(--space-2); }
.form__row--2 { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4); }

.form__section-title {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-bold);
  color: var(--color-text);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding-top: var(--space-2);
  border-top: 1px solid var(--color-border);
}

.form__field { display: flex; flex-direction: column; gap: var(--space-1); }

.form__label {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text);
}
.form__required { color: var(--color-coral); }

.form__input, .form__select, .form__textarea {
  width: 100%;
  padding: 10px 14px;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  color: var(--color-text);
  background: white;
  outline: none;
  transition: border-color var(--transition-fast);
  font-family: var(--font-family);
}
.form__input:focus, .form__select:focus, .form__textarea:focus { border-color: var(--color-navy); }
.form__input--error { border-color: var(--color-coral); }
.form__textarea { resize: vertical; min-height: 80px; }
.form__select { cursor: pointer; }
.form__error { font-size: var(--font-size-xs); color: var(--color-coral); }

.form__submit-error {
  padding: var(--space-3) var(--space-4);
  background: rgba(249,87,56,0.08);
  border: 1px solid rgba(249,87,56,0.2);
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  color: var(--color-coral);
}

.form__success {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-4);
  background: rgba(34,197,94,0.08);
  border: 1px solid rgba(34,197,94,0.2);
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  color: #16a34a;
}

.form__actions {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-3);
  padding-top: var(--space-2);
}

.preview-card {
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  text-align: center;
}
.preview-card__name {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: white;
  margin-bottom: var(--space-2);
}
.preview-card__location, .preview-card__dates {
  font-size: var(--font-size-sm);
  color: rgba(255,255,255,0.7);
}

@media (max-width: 768px) {
  .create-view__layout { grid-template-columns: 1fr; }
  .form__row--2 { grid-template-columns: 1fr; }
}
</style>
