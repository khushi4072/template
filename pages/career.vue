<script setup lang="ts">
import { ref } from 'vue'
import { contact } from '~/data/site'

useHead({
  title: 'Career | UrbanNest Properties',
  meta: [{ name: 'description', content: 'Explore career opportunities at UrbanNest Properties and submit your CV.' }],
})

const form = ref({
  name: '',
  email: '',
  profile: '',
  website: '',
})
const cv = ref<File | null>(null)
const cvInput = ref<HTMLInputElement | null>(null)
const state = ref<'idle' | 'sending' | 'success' | 'error'>('idle')
const errorMsg = ref('')

const onCvChange = (event: Event) => {
  const input = event.target as HTMLInputElement
  cv.value = input.files?.[0] || null
}

const submit = async () => {
  if (state.value === 'sending') return

  state.value = 'sending'
  errorMsg.value = ''

  try {
    const body = new FormData()
    body.append('name', form.value.name)
    body.append('email', form.value.email)
    body.append('profile', form.value.profile)
    body.append('website', form.value.website)
    if (cv.value) body.append('cv', cv.value)

    await $fetch('/api/career', { method: 'POST', body })
    state.value = 'success'
    form.value = { name: '', email: '', profile: '', website: '' }
    cv.value = null
    if (cvInput.value) cvInput.value.value = ''
  } catch (error: any) {
    state.value = 'error'
    errorMsg.value = error?.data?.statusMessage || 'Your application could not be submitted. Please try again.'
  }
}
</script>

<template>
  <main class="career-page">
    <section class="career-hero">
      <div class="hero-grid" aria-hidden="true"></div>
      <div class="container hero-content">
        <span class="kicker">CAREERS AT URBANNEST PROPERTIES</span>
        <h1>Build a meaningful <em>career with us.</em></h1>
        <p>Join a team that values professionalism, growth and long-term relationships. Share your details and CV to start your journey with UrbanNest Properties.</p>
      </div>
    </section>

    <section class="section application-section">
      <div class="container application-grid">
        <div class="application-copy">
          <span class="kicker">GROW WITH US</span>
          <h2>Bring your talent.<br /><em>We will build the future.</em></h2>
          <p>We welcome passionate professionals from sales, marketing, accounts, human resources and relationship management.</p>
          <div class="contact-line">
            <span>Questions?</span>
            <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>
          </div>
        </div>

        <form class="career-form" @submit.prevent="submit">
          <h3>Submit Your Application</h3>
          <p class="form-intro">Complete the form below. Fields marked with * are required.</p>

          <input
            v-model="form.website"
            type="text"
            name="website"
            class="hp"
            tabindex="-1"
            autocomplete="off"
            aria-hidden="true"
          />

          <label>
            Full Name *
            <input v-model.trim="form.name" type="text" required maxlength="80" autocomplete="name" placeholder="Enter your full name" />
          </label>

          <div class="field-row">
            <label>
              Email Address *
              <input v-model.trim="form.email" type="email" required maxlength="120" autocomplete="email" placeholder="you@example.com" />
            </label>
            <label>
              Profile You Are Looking For *
              <input v-model.trim="form.profile" type="text" required maxlength="120" placeholder="e.g. Sales Executive" />
            </label>
          </div>

          <label>
            Upload CV *
            <span class="file-control">
              <input
                ref="cvInput"
                type="file"
                required
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                @change="onCvChange"
              />
              <span>{{ cv ? cv.name : 'Choose PDF or DOC/DOCX file (max 5 MB)' }}</span>
            </span>
          </label>

          <button type="submit" :disabled="state === 'sending'">
            {{ state === 'sending' ? 'Submitting…' : 'Submit Application' }}
          </button>

          <p v-if="state === 'success'" class="message success" role="status">Thank you! Your application has been submitted successfully.</p>
          <p v-if="state === 'error'" class="message error" role="alert">{{ errorMsg }}</p>
        </form>
      </div>
    </section>
  </main>
</template>

<style scoped>
.career-page { background: #fff; }
.career-hero {
  position: relative;
  overflow: hidden;
  padding: 110px 0 120px;
  color: #fff;
  background:
    radial-gradient(circle at 85% 20%, rgba(197,163,106,.22), transparent 34%),
    linear-gradient(135deg, #0f1c2e 0%, #203954 100%);
}
.hero-grid {
  position: absolute;
  inset: 0;
  opacity: .13;
  background-image:
    linear-gradient(rgba(255,255,255,.18) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.18) 1px, transparent 1px);
  background-size: 72px 72px;
  mask-image: linear-gradient(to right, #000, transparent 90%);
}
.hero-content { position: relative; max-width: 820px; }
.kicker { display: block; margin-bottom: 20px; font-size: 12px; font-weight: 700; letter-spacing: .22em; color: var(--gold); }
.hero-content h1 { font-size: clamp(48px, 7vw, 82px); line-height: 1.03; }
.hero-content h1 em { display: block; color: var(--gold-light); font-weight: 500; }
.hero-content p { max-width: 690px; margin-top: 28px; color: rgba(255,255,255,.78); font-size: 18px; line-height: 1.8; }
.application-section { background: var(--card); }
.application-grid { display: grid; grid-template-columns: .85fr 1.15fr; gap: clamp(44px, 8vw, 100px); align-items: start; }
.application-copy { position: sticky; top: 120px; padding-top: 18px; }
.application-copy h2 { font-size: clamp(42px, 5vw, 62px); line-height: 1.12; color: var(--navy-900); }
.application-copy h2 em { color: var(--gold); font-weight: 500; }
.application-copy > p { margin-top: 26px; color: var(--muted); font-size: 17px; line-height: 1.8; }
.contact-line { display: grid; gap: 4px; margin-top: 34px; padding-top: 22px; border-top: 1px solid var(--line); }
.contact-line span { font-size: 12px; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); }
.contact-line a { width: fit-content; color: var(--navy-800); font-weight: 700; }
.career-form {
  display: grid;
  gap: 20px;
  padding: clamp(28px, 5vw, 48px);
  border-radius: 24px;
  background: #fff;
  border-top: 3px solid var(--gold);
  box-shadow: 0 24px 70px -40px rgba(15,28,46,.45);
}
.career-form h3 { color: var(--navy-900); font-size: 34px; }
.form-intro { margin-bottom: 8px; color: var(--muted); font-size: 14px; }
.field-row { display: grid; grid-template-columns: 1fr 160px; gap: 18px; }
label { display: grid; gap: 8px; color: var(--navy-700); font-size: 12px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
input[type="text"], input[type="email"], input[type="number"] {
  width: 100%;
  height: 50px;
  padding: 0 15px;
  border: 1px solid #d9dee5;
  border-radius: 9px;
  background: #fbfbfa;
  color: var(--ink);
  font: 400 15px var(--sans);
  letter-spacing: 0;
  text-transform: none;
}
input:focus { outline: none; border-color: var(--gold); box-shadow: 0 0 0 3px rgba(197,163,106,.18); }
.file-control {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 58px;
  padding: 10px 14px;
  border: 1px dashed #bcc4ce;
  border-radius: 9px;
  background: #fbfbfa;
  overflow: hidden;
  text-transform: none;
  letter-spacing: 0;
  font-weight: 500;
  color: var(--muted);
}
.file-control input { position: absolute; inset: 0; opacity: 0; cursor: pointer; }
.career-form button {
  min-height: 52px;
  border: 0;
  border-radius: 9px;
  background: var(--navy-800);
  color: #fff;
  font: 700 13px var(--sans);
  letter-spacing: .12em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background .2s;
}
.career-form button:hover { background: var(--gold); }
.career-form button:disabled { opacity: .65; cursor: wait; }
.hp { position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0; }
.message { padding: 12px 14px; border-radius: 8px; font-size: 14px; }
.success { background: #e8f5ec; color: #24643a; }
.error { background: #fdecec; color: #9d2f2f; }
@media (max-width: 800px) {
  .career-hero { padding: 80px 0 90px; }
  .application-grid { grid-template-columns: 1fr; }
  .application-copy { position: static; }
}
@media (max-width: 560px) {
  .career-hero { padding: 68px 0 74px; }
  .hero-content h1 { font-size: clamp(42px, 13vw, 58px); }
  .hero-content p { font-size: 16px; }
  .field-row { grid-template-columns: 1fr; }
  .career-form { padding: 28px 20px; border-radius: 18px; }
  .career-form h3 { font-size: 29px; }
}
</style>
