<script setup>
import { ref, reactive } from 'vue';
import { INCIDENT_STATUSES, RESOLUTION_TYPES } from '../constants/toolOptions';

const props = defineProps({
  incidents: {
    type: Array,
    default: () => []
  }
});

const emit = defineEmits(['update-status', 'resolve']);

const showResolveModal = ref(false);
const resolveForm = reactive({
  incidentId: '',
  resolution: RESOLUTION_TYPES[0],
  resolutionDetail: ''
});

function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function getStatusClass(status) {
  switch (status) {
    case '待协商':
      return 'status-pending';
    case '协商中':
      return 'status-negotiating';
    case '已归档':
      return 'status-resolved';
    default:
      return '';
  }
}

function getReporterRoleText(role) {
  return role === 'owner' ? '拥有者' : '借用者';
}

function openResolveModal(incidentId) {
  resolveForm.incidentId = incidentId;
  resolveForm.resolution = RESOLUTION_TYPES[0];
  resolveForm.resolutionDetail = '';
  showResolveModal.value = true;
}

function closeResolveModal() {
  showResolveModal.value = false;
}

function submitResolve() {
  if (!resolveForm.resolutionDetail.trim()) return;
  emit('resolve', resolveForm.incidentId, resolveForm.resolution, resolveForm.resolutionDetail);
  closeResolveModal();
}

function handleStatusChange(incidentId, status) {
  emit('update-status', incidentId, status);
}
</script>

<template>
  <div class="incident-list">
    <h3>异常记录（长期信用参考）</h3>

    <div v-if="!incidents.length" class="muted no-incidents">
      暂无异常记录
    </div>

    <article v-for="incident in incidents" :key="incident.id" class="incident-card">
      <div class="incident-header">
        <div class="incident-type-badge">{{ incident.type }}</div>
        <span :class="['status-badge', getStatusClass(incident.status)]">{{ incident.status }}</span>
      </div>

      <p class="incident-description">{{ incident.description }}</p>

      <div v-if="incident.note" class="incident-note">
        <div class="incident-note-label">问题说明</div>
        <p class="incident-note-text">{{ incident.note }}</p>
      </div>

      <div class="incident-meta">
        <span>报告人：{{ incident.reporter }}（{{ getReporterRoleText(incident.reporterRole) }}）</span>
        <span>报告时间：{{ formatDate(incident.createdAt) }}</span>
      </div>

      <div v-if="incident.status === '已归档'" class="incident-resolution">
        <div class="resolution-label">处理结果：{{ incident.resolution }}</div>
        <p class="resolution-detail">{{ incident.resolutionDetail }}</p>
        <div class="resolution-date">归档时间：{{ formatDate(incident.resolvedAt) }}</div>
      </div>

      <div v-if="incident.status !== '已归档'" class="incident-actions">
        <div class="status-select-wrapper">
          <label>更新状态：</label>
          <select
            :value="incident.status"
            @change="handleStatusChange(incident.id, $event.target.value)"
          >
            <option v-for="status in INCIDENT_STATUSES.slice(0, 2)" :key="status" :value="status">
              {{ status }}
            </option>
          </select>
        </div>
        <button
          type="button"
          class="primary-button resolve-btn"
          @click="openResolveModal(incident.id)"
        >
          协商处理并归档
        </button>
      </div>
    </article>

    <div v-if="showResolveModal" class="modal-overlay" @click.self="closeResolveModal">
      <div class="modal-content resolve-modal">
        <div class="modal-header">
          <h3>协商处理</h3>
          <button type="button" class="close-btn" @click="closeResolveModal">×</button>
        </div>

        <form class="resolve-form" @submit.prevent="submitResolve">
          <div class="form-row">
            <label>
              处理方式
              <select v-model="resolveForm.resolution">
                <option v-for="type in RESOLUTION_TYPES" :key="type" :value="type">{{ type }}</option>
              </select>
            </label>
          </div>

          <div class="form-row">
            <label>
              处理详情
              <textarea
                v-model="resolveForm.resolutionDetail"
                required
                rows="3"
                placeholder="请详细描述双方协商的处理结果..."
              ></textarea>
            </label>
          </div>

          <div class="form-actions">
            <button type="button" class="secondary-button" @click="closeResolveModal">取消</button>
            <button type="submit" class="primary-button">确认归档</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
