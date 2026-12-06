import http from 'k6/http'
import { check, sleep } from 'k6'
import { BASE_URL } from '../config.js'

export const options = {
  stages: [
    { duration: '10s', target: 10 },
    { duration: '15s', target: 100 }, // pico de usuários virtuais
    { duration: '15s', target: 100 }, // manutenção do pico
    { duration: '10s', target: 0 },   // redução gradual
  ],
};

export default function () {
    let response = http.get(`${BASE_URL}/api/books`)

    check(response, {
        'Status code deve ser 200': (r) => r.status === 200
    })

    sleep(1)
}