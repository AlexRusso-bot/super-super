# Переиспользуемые шаблоны
# Namespace
{{- define "service.namespace" -}}
{{ .Values.docker.project }}-{{ .Values.environment.kind }}
{{- end -}}

# Определяем образ сервиса
{{- define "service.image" -}}
{{ default "doxus.bpm.lanit" .Values.docker.host }}/{{ .Values.docker.project }}/{{ default "nightly-builds" .Values.docker.repository }}/{{ .Release.Name }}:{{ .Chart.AppVersion }}
{{- end -}}

# Определяем образ fluentbit
{{- define "fluent.image" -}}
{{ default "doxus.bpm.lanit" .Values.docker.host }}/{{ default "public/fluent" .Values.fluentbit.repository }}/{{ default "fluent-bit" .Values.fluentbit.image }}:{{ default "3.0.7" .Values.fluentbit.tag }}
{{- end -}}

#
{{- define "service.ports" -}}
{{- range .Values.ports }}
- name: {{ .name }}
  containerPort: {{ .containerPort }}
  protocol: {{ .protocol | default "TCP" }}
{{- end -}}
{{- end -}}

# Метаданные Kubernetes, которые используются для описания приложений в кластере
{{- define "service.labels" -}}
app.kubernetes.io/name: {{ .Release.Name }}
app.kubernetes.io/part-of: {{ .Release.Name }}
app.kubernetes.io/version: {{ .Chart.AppVersion }}
app.kubernetes.io/component: frontend
app.kubernetes.io/managed-by: helm
{{- end -}}

# Config type of storage
{{- define "service.volumes" -}}
{{- range .Values.volumes }}
- name: {{ .name }}
  {{- if .subPath }}
  configMap:
    name: {{ .name }}
    items:
      - key: {{ .subPath }}
        path: {{ .subPath }}
  {{- end }}
  {{- if not .subPath }}
  emptyDir: { }
  {{- end }}
{{- end -}}
{{- end -}}

# Path to mount new files
{{- define "service.volumeMounts" -}}
{{- range .Values.volumes }}
- name: {{ .name }}
  mountPath: {{ .mountPath }}
  {{- if .subPath }}
  subPath: {{ .subPath}}
  {{- end }}
{{- end }}
{{- end -}}

# System Resources for K8S
{{- define "service.resources" -}}
resources:
  requests:
    cpu: {{ default "100m" .Values.resources.requests.cpu }}
    memory: {{ default "200M" .Values.resources.requests.memory }}
  limits:
    cpu: {{ default "300m" .Values.resources.limits.cpu }}
    memory: {{ default "500M" .Values.resources.limits.memory }}
{{- end -}}