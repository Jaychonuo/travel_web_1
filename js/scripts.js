/**
 * 修复核心问题：
 * 1. 解决卡片点击无响应的BUG
 * 2. 优化地图初始化逻辑，避免重复加载
 * 3. 新增沈阳太阳谷汤泉地图坐标
 */

// 页面加载完成后再绑定事件（核心修复点）
document.addEventListener('DOMContentLoaded', function() {
    // 给所有卡片头部绑定点击事件
    document.querySelectorAll('.card-header').forEach(header => {
        header.addEventListener('click', function() {
            toggleCard(this);
        });
    });

    // 默认展开第一天
    const firstCard = document.querySelector('.card-header');
    if (firstCard) {
        toggleCard(firstCard);
    }

    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});

/**
 * 行程卡片折叠/展开交互
 * @param {HTMLElement} el - 点击的卡片头部元素
 */
function toggleCard(el) {
    try {
        // 获取卡片内容区域
        const cardBody = el.parentElement.querySelector('.card-body');
        // 获取切换图标
        const toggleIcon = el.querySelector('.card-toggle-icon');
        
        if (!cardBody || !toggleIcon) return;

        // 切换显示状态
        cardBody.classList.toggle('show');
        
        // 切换图标方向
        if (cardBody.classList.contains('show')) {
            toggleIcon.style.transform = 'rotate(180deg)';
            // 加载对应地图
            const mapId = cardBody.querySelector('.day-map')?.id;
            if (mapId) {
                initMap(mapId);
            }
        } else {
            toggleIcon.style.transform = 'rotate(0)';
        }
    } catch (e) {
        console.error('卡片切换失败:', e);
    }
}

/**
 * 初始化每日地图（新增太阳谷汤泉坐标）
 * @param {string} mapId - 地图容器ID
 */
function initMap(mapId) {
    // 避免重复初始化
    const mapContainer = document.getElementById(mapId);
    if (!mapContainer || mapContainer._AMapInitialized) return;
    mapContainer._AMapInitialized = true;

    // 各天景点坐标配置（新增太阳谷汤泉）
    const mapConfigs = {
        map1: {
            center: [123.4328, 41.8045],
            zoom: 11,
            points: [
                { name: '沈阳桃仙机场', lng: 123.4898, lat: 41.7473, step: 1 },
                { name: '沈阳北站/中街', lng: 123.4358, lat: 41.8105, step: 2 }
            ]
        },
        map2: {
            center: [123.4328, 41.8045],
            zoom: 12,
            points: [
                { name: '沈阳故宫', lng: 123.4372, lat: 41.8065, step: 1 },
                { name: '中街', lng: 123.4385, lat: 41.8120, step: 2 },
                { name: '张氏帅府', lng: 123.4438, lat: 41.8078, step: 3 },
                { name: '中街商圈', lng: 123.4385, lat: 41.8120, step: 4 },
                { name: '太阳谷汤泉', lng: 123.3828, lat: 41.7858, step: 5 } // 新增汤泉坐标
            ]
        },
        map3: {
            center: [125.3246, 43.8869],
            zoom: 10,
            points: [
                { name: '辽宁省博物馆', lng: 123.3458, lat: 41.7365, step: 1 },
                { name: '沈阳北站', lng: 123.4398, lat: 41.8168, step: 2 },
                { name: '长春站', lng: 125.3268, lat: 43.9025, step: 3 },
                { name: '这有山', lng: 125.2998, lat: 43.8785, step: 5 }
            ]
        },
        map4: {
            center: [125.3246, 43.8869],
            zoom: 10,
            points: [
                { name: '净月潭', lng: 125.4785, lat: 43.8468, step: 1 },
                { name: '东北虎园', lng: 125.4858, lat: 43.8398, step: 2 }
            ]
        },
        map5: {
            center: [126.6425, 45.7569],
            zoom: 10,
            points: [
                { name: '长春西站', lng: 125.2168, lat: 43.8458, step: 1 },
                { name: '哈尔滨西站', lng: 126.5368, lat: 45.6898, step: 2 },
                { name: '中央大街', lng: 126.6168, lat: 45.7658, step: 3 },
                { name: '冰雪大世界', lng: 126.5488, lat: 45.8188, step: 4 }
            ]
        },
        map6: {
            center: [126.6425, 45.7569],
            zoom: 12,
            points: [
                { name: '圣索菲亚教堂', lng: 126.6198, lat: 45.7628, step: 1 },
                { name: '731部队罪证陈列馆', lng: 126.5688, lat: 45.6988, step: 2 },
                { name: '中央大街', lng: 126.6168, lat: 45.7658, step: 3 }
            ]
        },
        map7: {
            center: [128.1726, 42.2518],
            zoom: 8,
            points: [
                { name: '哈尔滨站', lng: 126.6388, lat: 45.7688, step: 1 },
                { name: '长白山站', lng: 128.0688, lat: 42.4588, step: 2 },
                { name: '二道白河镇', lng: 128.1888, lat: 42.2688, step: 3 }
            ]
        },
        map8: {
            center: [128.1726, 42.2518],
            zoom: 10,
            points: [
                { name: '北坡集散中心', lng: 128.1988, lat: 42.2888, step: 1 },
                { name: '长白山北坡', lng: 128.1888, lat: 42.2688, step: 2 },
                { name: '天池', lng: 128.0788, lat: 42.0088, step: 3 }
            ]
        },
        map9: {
            center: [128.1726, 42.2518],
            zoom: 11,
            points: [
                { name: '魔界漂流', lng: 128.1088, lat: 42.3088, step: 1 },
                { name: '美人松公园', lng: 128.1988, lat: 42.2788, step: 2 }
            ]
        },
        map10: {
            center: [128.1726, 42.2518],
            zoom: 9,
            points: [
                { name: '二道白河镇', lng: 128.1888, lat: 42.2688, step: 1 },
                { name: '长白山白山机场', lng: 127.9888, lat: 42.1888, step: 2 }
            ]
        }
    };

    // 获取当前地图配置
    const config = mapConfigs[mapId];
    if (!config) return;

    try {
        // 初始化地图
        const map = new AMap.Map(mapId, {
            zoom: config.zoom,
            center: config.center,
            resizeEnable: true,
            mapStyle: 'amap://styles/light'
        });

        // 添加缩放控件
        map.addControl(new AMap.Scale());
        map.addControl(new AMap.ZoomControl({
            position: 'RB'
        }));

        // 标记景点
        config.points.forEach((point, index) => {
            // 创建自定义标记
            const marker = new AMap.Marker({
                position: [point.lng, point.lat],
                title: `${point.step}. ${point.name}`,
                icon: new AMap.Icon({
                    size: new AMap.Size(36, 36),
                    image: `https://a.amap.com/jsapi_demos/static/demo-center/icons/poi-marker-default.png`,
                    imageSize: new AMap.Size(36, 36)
                }),
                offset: new AMap.Pixel(-18, -18),
                zIndex: 10 + index
            });

            // 添加数字标签
            marker.setLabel({
                content: `<div style="
                    width: 24px;
                    height: 24px;
                    line-height: 24px;
                    text-align: center;
                    background: #3b82f6;
                    color: white;
                    border-radius: 50%;
                    font-size: 12px;
                    font-weight: 600;
                ">${point.step}</div>`,
                offset: new AMap.Pixel(6, -6)
            });

            // 添加到地图
            marker.setMap(map);

            // 点击标记显示信息窗口
            const infoWindow = new AMap.InfoWindow({
                content: `
                    <div style="padding: 8px 12px; min-width: 120px;">
                        <div style="font-weight: 600; color: #1e293b; margin-bottom: 4px;">
                            ${point.step}. ${point.name}
                        </div>
                        <div style="font-size: 12px; color: #64748b;">
                            坐标：${point.lng.toFixed(4)}, ${point.lat.toFixed(4)}
                        </div>
                    </div>
                `,
                offset: new AMap.Pixel(0, -30)
            });

            marker.on('click', () => {
                infoWindow.open(map, marker.getPosition());
            });
        });

        // 绘制路线
        const path = config.points.map(point => [point.lng, point.lat]);
        const polyline = new AMap.Polyline({
            path: path,
            strokeColor: '#3b82f6',
            strokeWeight: 4,
            strokeOpacity: 0.8,
            strokeStyle: 'solid',
            lineJoin: 'round'
        });
        polyline.setMap(map);

        // 添加路线动画
        polyline.on('mouseover', () => {
            polyline.setOptions({
                strokeWeight: 6,
                strokeOpacity: 1
            });
        });

        polyline.on('mouseout', () => {
            polyline.setOptions({
                strokeWeight: 4,
                strokeOpacity: 0.8
            });
        });
    } catch (e) {
        console.error('地图初始化失败:', e);
        mapContainer.innerHTML = '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:#666;">地图加载失败，请刷新页面</div>';
    }
}

// 窗口大小变化时重新调整地图大小
window.addEventListener('resize', () => {
    document.querySelectorAll('.day-map').forEach(mapContainer => {
        if (mapContainer._AMapInitialized) {
            try {
                const map = AMap.getInstanceById(mapContainer.id);
                if (map) {
                    map.resize();
                }
            } catch (e) {
                console.error('地图调整大小失败:', e);
            }
        }
    });
});