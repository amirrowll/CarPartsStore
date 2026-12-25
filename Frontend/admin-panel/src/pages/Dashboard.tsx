import React from 'react'
import {
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  CardHeader,
  IconButton,
} from '@mui/material'
import {
  ShoppingCart,
  Inventory,
  People,
  AttachMoney,
  TrendingUp,
  MoreVert,
} from '@mui/icons-material'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const Dashboard: React.FC = () => {
  const stats = [
    { title: 'کل محصولات', value: '1,234', icon: <Inventory />, color: '#1976d2' },
    { title: 'سفارشات امروز', value: '45', icon: <ShoppingCart />, color: '#2e7d32' },
    { title: 'کاربران فعال', value: '89', icon: <People />, color: '#ed6c02' },
    { title: 'درآمد ماه', value: '۱۲,۵۰۰,۰۰۰', icon: <AttachMoney />, color: '#9c27b0' },
  ]

  const salesData = [
    { month: 'فروردین', sales: 4000 },
    { month: 'اردیبهشت', sales: 3000 },
    { month: 'خرداد', sales: 5000 },
    { month: 'تیر', sales: 4500 },
    { month: 'مرداد', sales: 6000 },
    { month: 'شهریور', sales: 5500 },
  ]

  const recentOrders = [
    { id: 1, customer: 'علی محمدی', amount: '۲۵۰,۰۰۰', status: 'تحویل شده' },
    { id: 2, customer: 'مریم کریمی', amount: '۱۸۰,۰۰۰', status: 'در حال پردازش' },
    { id: 3, customer: 'رضا احمدی', amount: '۳۲۰,۰۰۰', status: 'ارسال شده' },
    { id: 4, customer: 'سارا نوری', amount: '۱۵۰,۰۰۰', status: 'تحویل شده' },
  ]

  return (
    <Box sx={{ flexGrow: 1, p: 3 }}>
      <Typography variant="h4" gutterBottom>
        داشبورد
      </Typography>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Box
                    sx={{
                      backgroundColor: stat.color,
                      borderRadius: '50%',
                      p: 1,
                      mr: 2,
                      color: 'white',
                    }}
                  >
                    {stat.icon}
                  </Box>
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography color="textSecondary" variant="body2">
                      {stat.title}
                    </Typography>
                    <Typography variant="h5">{stat.value}</Typography>
                  </Box>
                  <IconButton size="small">
                    <TrendingUp />
                  </IconButton>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Charts and Recent Orders */}
      <Grid container spacing={3}>
        {/* Sales Chart */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              نمودار فروش ۶ ماه گذشته
            </Typography>
            <Box sx={{ height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="sales" stroke="#1976d2" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>

        {/* Recent Orders */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">سفارشات اخیر</Typography>
              <IconButton size="small">
                <MoreVert />
              </IconButton>
            </Box>
            {recentOrders.map((order) => (
              <Box
                key={order.id}
                sx={{
                  p: 2,
                  mb: 1,
                  borderRadius: 1,
                  backgroundColor: 'background.default',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Box>
                  <Typography variant="body2" color="textSecondary">
                    {order.customer}
                  </Typography>
                  <Typography variant="body1">{order.amount} تومان</Typography>
                </Box>
                <Typography
                  variant="caption"
                  sx={{
                    px: 1,
                    py: 0.5,
                    borderRadius: 1,
                    backgroundColor: order.status === 'تحویل شده' ? '#d4edda' : '#fff3cd',
                    color: order.status === 'تحویل شده' ? '#155724' : '#856404',
                  }}
                >
                  {order.status}
                </Typography>
              </Box>
            ))}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}

export default Dashboard