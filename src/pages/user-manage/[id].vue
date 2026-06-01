<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12">
        <v-head-card :title="t('userDetail')" icon="mdi-account-details">
          <v-progress-circular
            v-if="loading"
            indeterminate
            color="primary"
            class="d-flex justify-center"
          />
          <div v-else-if="error" class="text-center">
            <v-icon color="error" size="48">mdi-alert-circle</v-icon>
            <p class="text--error">{{ error }}</p>
          </div>
          <div v-else>
            <v-list>
              <v-list-item>
                <v-list-item-content>
                  <v-list-item-subtitle>{{ t('username') }}</v-list-item-subtitle>
                  <v-list-item-title>{{ user?.username }}</v-list-item-title>
                </v-list-item-content>
              </v-list-item>
              <v-list-item>
                <v-list-item-content>
                  <v-list-item-subtitle>{{ t('name') }}</v-list-item-subtitle>
                  <v-list-item-title>{{ user?.name || '-' }}</v-list-item-title>
                </v-list-item-content>
              </v-list-item>
              <v-list-item>
                <v-list-item-content>
                  <v-list-item-subtitle>{{ t('email') }}</v-list-item-subtitle>
                  <v-list-item-title>{{ user?.email || '-' }}</v-list-item-title>
                </v-list-item-content>
              </v-list-item>
              <v-list-item>
                <v-list-item-content>
                  <v-list-item-subtitle>{{ t('group') }}</v-list-item-subtitle>
                  <v-list-item-title>
                    <v-chip
                      v-for="(groupId, i) in user?.groups"
                      :key="i"
                      :color="groupColor(groups, groupId)"
                      class="mr-1"
                    >
                      {{ groupName(groups, groupId) }}
                    </v-chip>
                  </v-list-item-title>
                </v-list-item-content>
              </v-list-item>
              <v-list-item>
                <v-list-item-content>
                  <v-list-item-subtitle>{{ t('joinDate') }}</v-list-item-subtitle>
                  <v-list-item-title>{{ formatTime(user?.joinDate || '') }}</v-list-item-title>
                </v-list-item-content>
              </v-list-item>
            </v-list>
          </div>
        </v-head-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import {
  getUser,
  getGroups,
  type IUserData,
  type Group,
} from '@/api/users'
import { formatTime } from '@/utils/date'
import { groupName, groupColor } from '@/utils/group'

const { t } = useI18n()
const props = defineProps<{ id: string }>()
const loading = ref(true)
const error = ref('')
const user = ref<IUserData | null>(null)
const groups = ref<Group[]>([])

onMounted(async () => {
  try {
    const userId = parseInt(props.id)
    if (isNaN(userId)) {
      throw new Error('Invalid user ID')
    }
    const [userRes, groupsRes] = await Promise.all([
      getUser(userId),
      getGroups(),
    ])
    user.value = userRes.data
    groups.value = groupsRes.data
  } catch (e) {
    error.value = t('errorLoading') || 'Failed to load user data'
    Message.error(e)
  } finally {
    loading.value = false
  }
})
</script>

<script lang="ts">
export default defineComponent({ name: 'UserDetail' })
</script>

<route lang="json">
{ "meta": { "title": "userDetail", "breadcrumb": "disabled" } }
</route>

<i18n lang="json">
{
  "en": {
    "errorLoading": "Failed to load user data"
  },
  "zh": {
    "errorLoading": "加载用户数据失败"
  }
}
</i18n>
