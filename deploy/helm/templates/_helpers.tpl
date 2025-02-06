# Namespace
{{- define "service.namespace" -}}
{{ .Values.docker.project }}-{{ .Values.environment.kind }}
{{- end -}}

# Определяем образ сервиса
{{- define "service.image" -}}
{{ default "doxus.bpm.lanit" .Values.docker.host }}/{{ .Values.docker.project }}/{{ default "nightly-builds" .Values.docker.repository }}/{{ .Chart.Name }}:{{ .Chart.AppVersion }}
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

#
{{- define "service.labels" -}}
app.kubernetes.io/name: {{ .Chart.Name }}
app.kubernetes.io/part-of: super-app
app.kubernetes.io/version: {{ .Chart.AppVersion }}
app.kubernetes.io/component: frontend
app.kubernetes.io/deployed-at: {{ now | date "Mon.2006-01-02.15-04-05.MST" | quote }}
app.kubernetes.io/managed-by: helm
{{- end -}}

#
{{- define "service.volumes" -}}
{{- range .Values.volumes }}
- name: {{ .name }}
  emptyDir: {}
{{- end -}}
{{- end -}}

#
{{- define "service.volumeMounts" -}}
{{- range .Values.volumes }}
- name: {{ .name }}
  {{- if .emptyDir.enabled }}
  mountPath: {{ .emptyDir.mountPath }}
  {{- end }}
{{- end }}
{{- end -}}

#
{{- define "service.resources" -}}
resources:
  requests:
    cpu: {{ default "100m" .Values.resources.requests.cpu }}
    memory: {{ default "200M" .Values.resources.requests.memory }}
  limits:
    cpu: {{ default "300m" .Values.resources.limits.cpu }}
    memory: {{ default "500M" .Values.resources.limits.memory }}
{{- end -}}