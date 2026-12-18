import request from '/@/utils/request';

export const login = (data: any) => request.post('/user/login', data, { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });

export const menu = () => request.get('/user/get-routers');
export const userInformation = () => {
    return request({
        url: '/user/information',
        method: 'get',
    })
}