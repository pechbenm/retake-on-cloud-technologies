Пересдача по облачным технологиям


Как устроено

Клиент приходит на localhost:80 в Ingress-контроллер (nginx). Путь `/` он направляет в `frontend-svc` (2 пода nginx), путь `/api` в `backend-svc` (2 пода Node.js). Backend берет настройки из ConfigMap `backend-config` и токен из Secret `backend-secret`.

Репозиторий: `backend/` (код и Dockerfile), `k8s/` (манифесты), `kind-config.yaml` (конфиг кластера).
 
Как запустить

1. `kind create cluster --name retake --config kind-config.yaml`
2. Установить ingress-nginx (controller-v1.14.0, провайдер kind) и дождаться готовности контроллера.
3. `docker build -t my-backend:1.0 backend/` и `kind load docker-image my-backend:1.0 --name retake`
4. `kubectl apply -f k8s/`
5. Проверить: `curl http://localhost/` и `curl http://localhost/api/hello

Ниже предоставлены скриншоты с этапами выполнения задания

Создание кластера и его проверка
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/76e7a0b0-9e91-48a0-a8fb-13994e4de27b" />

Установка и проверка контроллера
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/7c7bd1ca-5589-444d-af28-720dfb025fd4" />

Сбор образа, его проверка и загрузка в kind 
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/81c871ad-cf91-41b2-92f4-8b394f66d88e" />

Деплой
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/8bdcda6f-5c4a-421e-b82e-a0b05b8ae88e" />

Страница в браузере
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/546a78ac-2ddd-41bd-bd3c-33cf39c11e29" />

Проверка ingress
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/9e0ff400-6bc9-4e83-a9b5-56e44b90144f" />




