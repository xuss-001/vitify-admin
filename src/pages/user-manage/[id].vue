<template>
  <v-container fluid>
    <p>Username: {{ props.id }}</p>
    <p>{{ t('joinDate') }}: {{ formatTime(user?.joinDate ?? '', locale) }}</p>
  </v-container>
</template>

<script setup lang="ts">
import { getUser, type IUserData } from '@/api/users'
import { formatTime } from '@/utils/date'

const props = defineProps<{ id: string }>()
const { t, locale } = useI18n()
const user = ref<IUserData>()
getUser(Number(props.id)).then(({ data }) => (user.value = data))
</script>

<script lang="ts">
export default defineComponent({ name: 'UserDetail' })
</script>

<route lang="json">
{ "meta": { "title": "userDetail", "breadcrumb": "disabled" } }
</route>
