<template>
  <div class="upload-content">
    <file-pond
      name="image"
      ref="pond"
      label-idle="<svg aria-hidden='true' width='26' height='26' viewBox='0 0 26 26' xmlns='http://www.w3.org/2000/svg'><g><path fill='none' d='M0 0h24v24H0z'/><path fill='#a1b1c1' d='M3 19h18v2H3v-2zM13 5.828V17h-2V5.828L4.929 11.9l-1.414-1.414L12 2l8.485 8.485-1.414 1.414L13 5.83z'/></g></svg>"
      :label-file-processing="$t('upload.loading')"
      :label-tap-to-cancel="$t('upload.tapToCancel')"
      :label-file-processing-error="$t('upload.uploadError')"
      :label-tap-to-retry="$t('upload.tapToRetry')"
      :label-tap-to-undo="$t('upload.tapToUndo')"
      :label-file-type-not-allowed="$t('upload.fileTypeNotAllowed')"
      :label-file-processing-complete="$t('upload.fileProcessingComplete')"
      :file-validate-type-label-expected-types="
        $t('upload.expectedTypes', { allTypes: '{allTypes}' })
      "
      :label-max-file-size-exceeded="$t('upload.maxFileSizeExceeded')"
      :label-max-file-size="$t('upload.maxFileSize')"
      :max-file-size="10 * 1024 * 1024"
      allow-multiple="true"
      accepted-file-types="image/jpeg, image/png, image/gif, image/svg+xml, image/webp"
      :server="serverConfig"
      :files="files"
      @processfile="handleProcessFile"
    />
  </div>
</template>

<script>
import vueFilePond from "vue-filepond";
import { mapMutations } from "vuex";
import { imageApi } from "@/apis/image";

import "filepond/dist/filepond.min.css";
import "filepond-plugin-image-preview/dist/filepond-plugin-image-preview.css";

// Import image plugins
import FilePondPluginFileValidateType from "filepond-plugin-file-validate-type";
import FilePondPluginImagePreview from "filepond-plugin-image-preview";
import FilePondPluginFileValidateSize from "filepond-plugin-file-validate-size";

// Create FilePond component
const FilePond = vueFilePond(
  FilePondPluginFileValidateType,
  FilePondPluginFileValidateSize,
  FilePondPluginImagePreview
);

export default {
  name: "ImageUpload",
  data() {
    return {
      files: [],
      clickHandlers: [],
      serverConfig: {
        process: (fieldName, file, metadata, load, error, progress, abort) => {
          const controller = new AbortController();
          imageApi
            .uploadImage(file, {
              signal: controller.signal,
              onUploadProgress: (e) => {
                if (e.total) {
                  progress(true, e.loaded, e.total);
                }
              },
            })
            .then((res) => {
              load(res);
            })
            .catch((err) => {
              error(err?.message || this.$t("upload.uploadError"));
            });

          return {
            abort: () => {
              controller.abort();
              abort();
            },
          };
        },
      },
    };
  },
  beforeUnmount() {
    for (const { el, handler } of this.clickHandlers) {
      el.removeEventListener("click", handler);
    }
    this.clickHandlers = [];
  },
  methods: {
    ...mapMutations("links", {
      setLink: "setLink",
      setWrappedLink: "setWrappedLink",
      setShowShare: "setShowShare",
      setOriginType: "setOriginType",
      setHtmlType: "setHtmlType",
      setMarkdownType: "setMarkdownType",
    }),
    // 处理图片上传
    handleProcessFile(error, file) {
      if (error || !file) {
        return;
      }
      const el = window.document.querySelector("#filepond--item-" + file.id);
      if (!el) {
        return;
      }
      const handler = () => {
        this.setLink(file.serverId);
        this.setWrappedLink(`${this.$serverUrl}/images/${file.serverId}`);
        this.setOriginType("primary");
        this.setHtmlType("default");
        this.setMarkdownType("default");
        this.handleSelected(el);
      };
      el.addEventListener("click", handler);
      this.clickHandlers.push({ el, handler });
    },
    // 处理图片选中的效果
    handleSelected(el) {
      const items = Array.prototype.filter.call(
        el.parentNode.children,
        (child) => child !== el
      );
      for (let i = 0; i < items.length; i++) {
        items[i].classList.remove("selected");
      }
      if (el.classList.contains("selected")) {
        el.classList.remove("selected");
        this.setShowShare(false);
      } else {
        el.classList.add("selected");
        this.setShowShare(true);
      }
    },
  },
  components: {
    FilePond,
  },
};
</script>

<style scoped>
@media (min-height: 768px) {
  .upload-content {
    height: 630px;
  }
}

@media (min-height: 992px) {
  .upload-content {
    height: 760px;
  }
}

@media (min-height: 1200px) {
  .upload-content {
    height: 860px;
  }
}

.upload-content {
  margin: 0 auto;
  margin-top: calc(100% - 90%);
}

.upload-content :deep(.filepond--root) {
  box-sizing: initial;
  max-width: 60em;
  max-height: 30em;
  margin: 0 auto;
  border: 1px dashed rgba(0, 0, 0, 0.24);
  border-radius: 0.5em;
}

.upload-content :deep(.filepond--panel-root) {
  background-color: #f3f6f6;
}

.upload-content :deep([data-filepond-item-state*="error"] .filepond--item-panel),
.upload-content :deep([data-filepond-item-state*="invalid"] .filepond--item-panel) {
  background-color: #fd826d;
}

.upload-content :deep([data-filepond-item-state="processing-complete"] .filepond--item-panel) {
  background-color: #2da942;
}

.upload-content :deep(.filepond--image-preview-overlay-failure) {
  color: #fd826d;
}

.upload-content :deep(.filepond--image-preview-overlay-success) {
  color: #2da942;
}

.upload-content :deep(.filepond--file-status .filepond--file-status-sub) {
  color: #ffffff;
  opacity: 0.8;
}

/* file item 选中样式 */
.upload-content :deep(.filepond--list li.selected) {
  background: #ffffff;
  border: 2px dashed #a6a6a7;
  border-radius: 0.5em;
}
</style>
