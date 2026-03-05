import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.scss';
import router from './router'
import { RouterProvider } from 'react-router-dom'
import 'normalize.css' // 重置浏览器默认样式，比如不同浏览器默认 margin 不同

ReactDOM.createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
);

