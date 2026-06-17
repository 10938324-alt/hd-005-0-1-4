<script setup>
import { reactive, ref } from 'vue';
import { INCIDENT_TYPES } from '../constants/toolOptions';

const emit = defineEmits(['submit']);

const showForm = ref(false);

const form = reactive({
  type: INCIDENT_TYPES[0],
  reporter: '',
  reporterRole: 'borrower',
  description: '',
  note: ''
});

function openForm() {
  showForm.value = true;
}

function closeForm() {
  showForm.value = false;
  resetForm();
}

function resetForm() {
  form.type = INCIDENT_TYPES[0];
  form.reporter = '';
  form.reporterRole = 'borrower';
  form.description = '';
  form.note = '';
}

function submitIncident() {
  if (!form.description.trim()) return;

  emit('submit', { ...form });
  closeForm();
}
</script>

<template>
  <div class="incident-form-wrapper">
    <button class="secondary-button incident-report-btn" type="button" @click="openForm">
      发起异常报告
    </button>

    <div v-if="showForm" class="modal-overlay" @click.self="closeForm">
      <div class="modal-content incident-form-modal">
        <div class="modal-header">
          <h3>发起异常报告</h3>
          <button type="button" class="close-btn" @click="closeForm">×</button>
        </div>

        <form class="incident-form" @submit.prevent="submitIncident">
          <div class="form-row">
            <label>
              您的身份
              <div class="role-radio">
                <label>
                  <input type="radio" v-model="form.reporterRole" value="borrower" />
                  借用者
                </label>
                <label>
                  <input type="radio" v-model="form.reporterRole" value="owner" />
                  拥有者
                </label>
              </div>
            </label>
          </div>

          <div class="form-row">
            <label>
              异常类型
              <select v-model="form.type">
                <option v-for="type in INCIDENT_TYPES" :key="type" :value="type">{{ type }}</option>
              </select>
            </label>
          </div>

          <div class="form-row">
            <label>
              您的姓名
              <input v-model="form.reporter" placeholder="姓名或昵称" />
            </label>
          </div>

          <div class="form-row">
            <label>
              问题描述
              <textarea
                v-model="form.description"
                required
                rows="4"
                placeholder="请详细描述损坏情况或丢失的配件信息..."
              ></textarea>
            </label>
          </div>

          <div class="form-row">
            <label>
              问题说明（可选）
              <textarea
                v-model="form.note"
                rows="2"
                placeholder="可补充上传图片链接、相关说明等..."
              ></textarea>
            </label>
          </div>

          <div class="form-actions">
            <button type="button" class="secondary-button" @click="closeForm">取消</button>
            <button type="submit" class="primary-button">提交报告</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
