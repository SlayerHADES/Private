import React, { useState } from 'react';
import { QrCode, Users, Calendar, BarChart3, Play, Square, Clock, MapPin, Settings, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Teacher, ClassSession } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import QRCode from 'qrcode';
import pool from '@/db'; // Import the database pool

export const TeacherDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const teacher = user as Teacher;
  const [activeSession, setActiveSession] = useState<string | null>(null);
  const [qrValue, setQrValue] = useState<string>('');
  const [qrImage, setQrImage] = useState<string>('');
  const [reportSession, setReportSession] = useState<ClassSession | null>(null);

  // Mock data for today's sessions
  const todaySessions: ClassSession[] = [
    {
      id: '1',
      courseCode: 'CS301',
      courseName: 'Data Structures',
      teacherId: teacher?.id || '1',
      teacherName: `${teacher?.firstName} ${teacher?.lastName}`,
      startTime: '09:00',
      endTime: '10:30',
      room: 'Room 101',
      status: 'completed',
      attendees: ['Kshitij Jaiswal', 'Mayank Singh', 'Medhansh Vibhu', 'Manika Pathak', 'Anushkaa Dwary', 'Paranjay Senapati']
    },
    {
      id: '2',
      courseCode: 'CS302',
      courseName: 'Database Systems',
      teacherId: teacher?.id || '1',
      teacherName: `${teacher?.firstName} ${teacher?.lastName}`,
      startTime: '11:00',
      endTime: '12:30',
      room: 'Room 205',
      status: 'active',
      qrCode: 'QR123456',
      qrExpiry: new Date(Date.now() + 300000).toISOString() // 5 minutes from now
    },
    {
      id: '3',
      courseCode: 'CS303',
      courseName: 'Computer Networks',
      teacherId: teacher?.id || '1',
      teacherName: `${teacher?.firstName} ${teacher?.lastName}`,
      startTime: '14:00',
      endTime: '15:30',
      room: 'Room 301',
      status: 'scheduled'
    }
  ];

  const handleStartSession = (sessionId: string) => {
    setActiveSession(sessionId);
    // In real app, this would generate QR code and update session status
  };

  const handleEndSession = (sessionId: string) => {
    setActiveSession(null);
    // In real app, this would end session and finalize attendance
  };

  const handleGenerateQR = async () => {
    const value = `Session-${Date.now()}`; // Example QR value
    setQrValue(value);
    const url = await QRCode.toDataURL(value);
    setQrImage(url);
  };

  const getStatusBadge = (status: ClassSession['status']) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800 border-green-200">Completed</Badge>;
      case 'active':
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Active</Badge>;
      case 'scheduled':
        return <Badge className="bg-gray-100 text-gray-800 border-gray-200">Scheduled</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-teacher rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-foreground">
                  {teacher?.firstName} {teacher?.lastName}
                </h1>
                <p className="text-sm text-muted-foreground">
                  {teacher?.employeeId} • {teacher?.department}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm">
                <Settings className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={logout}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Left Column - Sessions & Analytics */}
          <div className="lg:col-span-3 space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Today's Classes</p>
                      <p className="text-2xl font-bold text-teacher-primary">{todaySessions.length}</p>
                    </div>
                    <Calendar className="w-8 h-8 text-teacher-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Active Sessions</p>
                      <p className="text-2xl font-bold text-teacher-primary">
                        {todaySessions.filter(s => s.status === 'active').length}
                      </p>
                    </div>
                    <Play className="w-8 h-8 text-teacher-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Total Students</p>
                      <p className="text-2xl font-bold text-teacher-primary">156</p>
                    </div>
                    <Users className="w-8 h-8 text-teacher-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Avg. Attendance</p>
                      <p className="text-2xl font-bold text-teacher-primary">87%</p>
                    </div>
                    <BarChart3 className="w-8 h-8 text-teacher-primary" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Today's Sessions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Today's Sessions</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {todaySessions.map((session) => (
                  <div
                    key={session.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-teacher-secondary/20 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-semibold text-foreground">
                          {session.courseName}
                        </h3>
                        {getStatusBadge(session.status)}
                        {session.status === 'active' && (
                          <Badge className="bg-orange-100 text-orange-800 border-orange-200">
                            QR Active
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {session.courseCode}
                      </p>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{session.startTime} - {session.endTime}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4" />
                          <span>{session.room}</span>
                        </div>
                        {session.attendees && (
                          <div className="flex items-center space-x-1">
                            <Users className="w-4 h-4" />
                            <span>{session.attendees.length} students</span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {session.status === 'scheduled' && (
                        <Button 
                          className="btn-teacher"
                          onClick={() => handleStartSession(session.id)}
                        >
                          <Play className="w-4 h-4 mr-2" />
                          Start Session
                        </Button>
                      )}
                      
                      {session.status === 'active' && (
                        <>
                          <Button 
                            className="btn-teacher"
                            onClick={() => handleEndSession(session.id)}
                          >
                            <Square className="w-4 h-4 mr-2" />
                            End Session
                          </Button>
                          <Button variant="outline">
                            <QrCode className="w-4 h-4 mr-2" />
                            View QR
                          </Button>
                        </>
                      )}
                      
                      {session.status === 'completed' && (
                        <Button variant="outline" onClick={() => setReportSession(session)}>
                          <BarChart3 className="w-4 h-4 mr-2" />
                          View Report
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Quick Actions */}
          <div className="space-y-6">
            {/* QR Generator Card */}
            <Card>
              <CardHeader>
                <CardTitle>QR Generator</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="w-32 h-32 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center mx-auto mb-4">
                    {qrImage ? (
                      <img src={qrImage} alt="QR Code" className="w-28 h-28" />
                    ) : (
                      <QrCode className="w-16 h-16 text-gray-400" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    {qrImage ? qrValue : 'No active QR code'}
                  </p>
                  <Button className="w-full btn-teacher" onClick={handleGenerateQR}>
                    Generate QR Code
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full btn-teacher justify-start">
                  <Play className="w-4 h-4 mr-3" />
                  Start New Session
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="w-4 h-4 mr-3" />
                  Mark Manual Attendance
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <BarChart3 className="w-4 h-4 mr-3" />
                  View Analytics
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="w-4 h-4 mr-3" />
                  Manage Schedule
                </Button>
              </CardContent>
            </Card>

            {/* Recent Activities */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-foreground">CS301 session completed</p>
                      <p className="text-muted-foreground">28/30 students attended</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-foreground">QR code generated</p>
                      <p className="text-muted-foreground">CS302 - Active now</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-foreground">Upcoming: CS303</p>
                      <p className="text-muted-foreground">In 2 hours</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Report Modal */}
      {reportSession && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg p-6 shadow-lg w-full max-w-md">
            <h2 className="text-lg font-semibold mb-2">
              Report: {reportSession.courseName}
            </h2>
            <p className="mb-1 text-sm text-muted-foreground">
              {reportSession.courseCode} | {reportSession.startTime} - {reportSession.endTime}
            </p>
            <p className="mb-1 text-sm text-muted-foreground">
              Room: {reportSession.room}
            </p>
            <p className="mb-3 text-sm text-muted-foreground">
              Teacher: {reportSession.teacherName}
            </p>
            <div className="mb-3">
              <strong>Attendees:</strong>
              <ul className="list-disc list-inside">
                {(reportSession.attendees ?? []).map((att, idx) => (
                  <li key={idx}>{att}</li>
                ))}
              </ul>
            </div>
            <Button className="mt-2 w-full" onClick={() => setReportSession(null)}>
              Close
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};