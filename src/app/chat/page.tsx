'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';

interface UserProfile {
  name: string;
  age: string;
  gender: string;
  interests: string;
}

export default function ChatPage() {
  const [currentMatch, setCurrentMatch] = useState<UserProfile | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [timeLeft, setTimeLeft] = useState(300); // 5 דקות
  const [isChatActive, setIsChatActive] = useState(true);
  const [debugSignalingStatus, setDebugSignalingStatus] = useState<string>('idle');
  const [queuedCandidatesCount, setQueuedCandidatesCount] = useState(0);
  const [localStreamPresent, setLocalStreamPresent] = useState(false);
  const [remoteStreamPresent, setRemoteStreamPresent] = useState(false);
  const [pcState, setPcState] = useState<string>('none');
  const [cameraStatus, setCameraStatus] = useState<'loading' | 'active' | 'error' | 'simulated'>('loading');
  const [, setIsSimulatedMode] = useState(false);
  
  // Separate refs for local and remote video
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const pcRef = useRef<RTCPeerConnection | null>(null);
  const candidatesQueueRef = useRef<RTCIceCandidateInit[]>([]);
  const expectingAnswerRef = useRef(false);
  const answerQueueRef = useRef<RTCSessionDescriptionInit | null>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const router = useRouter();

  const createDummyStream = useCallback(() => {
    // Create a dummy video stream for WebRTC when camera fails
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 480;
    const ctx = canvas.getContext('2d');
    
    // Draw a simple pattern
    if (ctx) {
      ctx.fillStyle = '#4F46E5';
      ctx.fillRect(0, 0, 640, 480);
      ctx.fillStyle = 'white';
      ctx.font = '48px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('📹 Camera Demo', 320, 200);
      ctx.fillText('(Simulation Mode)', 320, 280);
    }
    
    const stream = canvas.captureStream(30); // 30 FPS
    return stream;
  }, []);

  const startCamera = useCallback(async () => {
    console.log('🎥 Starting camera...');
    console.log('🌐 Current hostname:', window.location.hostname);
    console.log('🔌 Current port:', window.location.port);
    console.log('🌍 Current protocol:', window.location.protocol);
    console.log('🔍 User agent:', navigator.userAgent);
    setCameraStatus('loading');
    
    try {
      console.log('📹 Requesting camera access...');
      console.log('� Current location:', {
        href: window.location.href,
        protocol: window.location.protocol,
        hostname: window.location.hostname,
        port: window.location.port,
        isSecure: window.isSecureContext
      });
      console.log('�🎬 Available devices check...');
      console.log('  navigator.mediaDevices exists:', !!navigator.mediaDevices);
      console.log('  getUserMedia exists:', !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia));
      
      // בדיקה אם יש מכשירי מדיה זמינים
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        console.error('❌ MediaDevices API not available!');
        console.error('  This usually means:');
        console.error('  1. You are not on HTTPS or localhost');
        console.error('  2. The browser does not support camera access');
        console.error('  3. You are in an iframe without proper permissions');
        console.error('  Current hostname:', window.location.hostname);
        console.error('  Is secure context:', window.isSecureContext);
        throw new Error('MediaDevices API not supported');
      }
      
      const devices = await navigator.mediaDevices.enumerateDevices();
      console.log('🎥 Found devices:', devices.length);
      console.log('📹 Video devices:', devices.filter(d => d.kind === 'videoinput').length);
      
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 640 },
          height: { ideal: 480 }
        }, 
        audio: false 
      });
      
      console.log('✅ Camera stream received');
      console.log('🎬 Stream tracks:', stream.getTracks().length);
      console.log('📹 Video tracks:', stream.getVideoTracks().length);
      
      localStreamRef.current = stream;
      setLocalStreamPresent(true);
      
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
        
        // הוספת event listeners
        localVideoRef.current.onloadedmetadata = () => {
          console.log('📊 Video metadata loaded');
          if (localVideoRef.current) {
            localVideoRef.current.style.transform = 'scaleX(-1)'; // מאפקט מראה
            localVideoRef.current.play().then(() => {
              console.log('▶️ Video playing successfully');
              setCameraStatus('active');
            }).catch((error) => {
              console.log('⚠️ Play error:', error);
              setCameraStatus('active'); // גם עם שגיאת play, המצלמה עובדת
            });
          }
        };
        
        localVideoRef.current.onerror = (error) => {
          console.log('❌ Video error:', error);
          setCameraStatus('error');
        };
        
        // fallback - אם לא נטען תוך 3 שניות
        setTimeout(() => {
          setCameraStatus((currentStatus) => {
            if (currentStatus === 'loading') {
              console.log('⏰ Timeout - setting as active anyway');
              return 'active';
            }
            return currentStatus;
          });
        }, 3000);
      }
    } catch (error: unknown) {
      const err = error as Error;
      console.log('💥 Camera error:', error);
      console.log('🔍 Error name:', err?.name);
      console.log('🔍 Error message:', err?.message);
      console.log('🔍 Error details:', JSON.stringify(error));
      setCameraStatus('error');
      
      // הודעה ספציפית לפי סוג השגיאה
      if (err?.name === 'NotAllowedError') {
        console.log('❌ User denied camera permission');
        alert('⚠️ נדרשת הרשאה למצלמה. אנא אפשר גישה למצלמה בהגדרות הדפדפן.');
      } else if (err?.name === 'NotFoundError') {
        console.log('❌ No camera found');
        alert('⚠️ לא נמצאה מצלמה. אנא ודא שמצלמה מחוברת למחשב.');
      } else if (err?.name === 'NotSupportedError') {
        console.log('❌ Camera not supported');
        alert('⚠️ הדפדפן לא תומך בגישה למצלמה.');
      } else if (err?.name === 'NotReadableError') {
        console.log('❌ Camera is being used by another app');
        alert('⚠️ המצלמה בשימוש על ידי אפליקציה אחרת (דפדפן אחר או אפליקציה).\n\nפתרון: סגור דפדפנים אחרים או אפליקציות שמשתמשות במצלמה.');
      }
      
      // Create dummy stream for WebRTC functionality
      console.log('🎭 Creating dummy stream for WebRTC...');
      const dummyStream = createDummyStream();
      localStreamRef.current = dummyStream;
      setLocalStreamPresent(true);
      
      // מעבר למצב סימולציה אחרי שגיאה
      setTimeout(() => {
        console.log('🎭 Switching to simulation mode after error');
        setCameraStatus('simulated');
        setIsSimulatedMode(true);
      }, 2000);
    }
  }, [createDummyStream]);

  // Create peer connection with STUN servers for NAT traversal
  const createPeerConnection = useCallback(() => {
    const pc = new RTCPeerConnection({
      iceServers: [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' },
        { urls: 'stun:stun2.l.google.com:19302' }
      ]
    });
    
    pcRef.current = pc;
    
    pc.onsignalingstatechange = () => {
      console.log('PC signalingState ->', pc.signalingState);
      setPcState(pc.signalingState || 'unknown');
    };
    
    pc.oniceconnectionstatechange = () => {
      console.log('PC iceConnectionState ->', pc.iceConnectionState);
    };
    
    pc.onicecandidate = (ev) => {
      if (ev.candidate && wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
        console.log('Sending ICE candidate');
        wsRef.current.send(JSON.stringify({ type: 'candidate', room: 'demo-room', payload: ev.candidate }));
      }
    };
    
    pc.ontrack = (ev) => {
      console.log('🎉🎉🎉 ONTRACK EVENT FIRED!!! 🎉🎉🎉');
      console.log('Remote track received!', {
        streams: ev.streams,
        streamCount: ev.streams.length,
        track: ev.track,
        trackKind: ev.track.kind,
        trackEnabled: ev.track.enabled,
        trackReadyState: ev.track.readyState
      });
      
      if (remoteVideoRef.current && ev.streams[0]) {
        console.log('Setting remote video srcObject to stream:', ev.streams[0]);
        remoteVideoRef.current.srcObject = ev.streams[0];
        setRemoteStreamPresent(true);
        console.log('✅ Remote video element updated with stream!');
        
        // Force video to play
        remoteVideoRef.current.play().catch(e => {
          console.log('Remote video play failed:', e);
        });
      } else {
        console.log('❌ Cannot set remote video:', {
          hasRemoteVideoRef: !!remoteVideoRef.current,
          hasStream: !!ev.streams[0]
        });
      }
    };
    
    return pc;
  }, []);

  const initSignaling = useCallback(async (demoUserKey?: string) => {
    if (typeof window === 'undefined') return;
    
    try {
      // For demo purposes, use regular WebSocket (ws://) since SSL certificates are complex
      // In production, you would use wss:// with proper certificates
      const protocol = 'ws:';
      const signalingHost = window.location.hostname;
      const wsUrl = `${protocol}//${signalingHost}:8888`;
      
      console.log('🌐 Current window.location:', {
        protocol: window.location.protocol,
        hostname: window.location.hostname,
        host: window.location.host,
        href: window.location.href
      });
      console.log('🔗 Attempting to connect to signaling server:', wsUrl);
      console.log('🔗 Using regular WebSocket for demo simplicity');
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;
      
      ws.onerror = (error) => {
        console.error('❌ WebSocket error:', error);
        console.error('❌ WebSocket URL was:', wsUrl);
        setDebugSignalingStatus('error');
      };

      ws.onclose = (event) => {
        console.log('🔌 WebSocket closed:', {
          code: event.code,
          reason: event.reason,
          wasClean: event.wasClean
        });
        setDebugSignalingStatus('disconnected');
      };

      ws.onopen = () => {
        console.log('🔗 Signaling connected successfully!');
        console.log('🎯 WebSocket readyState:', ws.readyState);
        setDebugSignalingStatus('connected');
        ws.send(JSON.stringify({ type: 'join', room: 'demo-room', payload: { user: demoUserKey } }));
        console.log('📤 Sent join message for user:', demoUserKey);
        
        if (demoUserKey === 'user1') {
          // Initiator: create offer after a short delay
          setTimeout(async () => {
            try {
              console.log('USER1: Creating peer connection as initiator...');
              const pc = createPeerConnection();
              
              // Always try to add local media
              if (localStreamRef.current) {
                console.log('USER1: Adding existing local stream to PC');
                localStreamRef.current.getTracks().forEach(track => {
                  pc.addTrack(track, localStreamRef.current!);
                });
              } else {
                console.log('USER1: No local stream, starting camera for initiator...');
                await startCamera();
                if (localStreamRef.current) {
                  const stream = localStreamRef.current as MediaStream;
                  stream.getTracks().forEach((track: MediaStreamTrack) => {
                    pc.addTrack(track, stream);
                  });
                }
              }
              
              console.log('USER1: Creating offer...');
              const offer = await pc.createOffer();
              await pc.setLocalDescription(offer);
              expectingAnswerRef.current = true;
              
              console.log('USER1: Sending offer via signaling');
              ws.send(JSON.stringify({ type: 'offer', room: 'demo-room', payload: offer }));
            } catch (e) { 
              console.log('USER1: Offer creation error:', e); 
            }
          }, 2000); // Increased delay
        } else {
          // User2: just prepare for receiving offer
          console.log('USER2: Ready to receive offer...');
        }
      };

      ws.onmessage = async (msg) => {
        try {
          const data = JSON.parse(msg.data as string);
          const { type, payload } = data;
          console.log('Received signaling message:', type);
          
          if (type === 'offer') {
            console.log('📨 USER2: Received offer, creating answer...');
            
            // Only create PC if we don't have one yet
            let pc = pcRef.current;
            if (!pc) {
              console.log('USER2: Creating new peer connection for answer');
              pc = createPeerConnection();
            }
            
            // Add local media for answerer
            if (localStreamRef.current) {
              console.log('USER2: Adding existing local stream to answerer PC');
              localStreamRef.current.getTracks().forEach((track: MediaStreamTrack) => {
                pc.addTrack(track, localStreamRef.current!);
              });
            } else {
              console.log('USER2: Starting camera for answerer...');
              await startCamera();
              if (localStreamRef.current) {
                const stream = localStreamRef.current as MediaStream;
                stream.getTracks().forEach((track: MediaStreamTrack) => {
                  pc.addTrack(track, stream);
                });
              }
            }
            
            console.log('USER2: Setting remote description (offer)');
            await pc.setRemoteDescription(new RTCSessionDescription(payload));
            
            // Flush queued candidates
            if (candidatesQueueRef.current.length > 0) {
              console.log('USER2: Flushing queued candidates for answerer:', candidatesQueueRef.current.length);
              for (const candidate of candidatesQueueRef.current) {
                try { 
                  await pc.addIceCandidate(candidate); 
                } catch (e) { 
                  console.log('USER2: Flush candidate error:', e); 
                }
              }
              candidatesQueueRef.current = [];
              setQueuedCandidatesCount(0);
            }
            
            console.log('USER2: Creating answer...');
            const answer = await pc.createAnswer();
            await pc.setLocalDescription(answer);
            
            console.log('USER2: Sending answer via signaling');
            ws.send(JSON.stringify({ type: 'answer', room: 'demo-room', payload: answer }));
            
          } else if (type === 'answer') {
            console.log('📨 USER1: Received answer');
            const pc = pcRef.current;
            if (pc && payload) {
              console.log('USER1: PC state before setRemoteDescription:', pc.signalingState);
              
              // Only set remote description if we're in the right state
              if (pc.signalingState === 'have-local-offer') {
                try {
                  console.log('USER1: Setting remote description (answer)');
                  await pc.setRemoteDescription(new RTCSessionDescription(payload));
                  expectingAnswerRef.current = false;
                  console.log('✅ USER1: Answer applied successfully');
                  
                  // Flush queued candidates for initiator
                  if (candidatesQueueRef.current.length > 0) {
                    console.log('USER1: Flushing queued candidates for initiator:', candidatesQueueRef.current.length);
                    for (const candidate of candidatesQueueRef.current) {
                      try { 
                        await pc.addIceCandidate(candidate); 
                      } catch (e) { 
                        console.log('USER1: Flush candidate error:', e); 
                      }
                    }
                    candidatesQueueRef.current = [];
                    setQueuedCandidatesCount(0);
                  }
                } catch (e) {
                  console.log('❌ USER1: setRemoteDescription (answer) failed:', e, 'pc.signalingState=', pc.signalingState);
                }
              } else {
                console.log('❌ USER1: Wrong signaling state for answer:', pc.signalingState, 'expected: have-local-offer');
              }
            } else {
              console.log('❌ USER1: No PC or payload for answer');
            }
            
          } else if (type === 'candidate') {
            console.log('📨 Received ICE candidate');
            const pc = pcRef.current;
            if (pc && payload) {
              const remoteDesc = pc.remoteDescription;
              console.log('ICE candidate - PC state:', pc.signalingState, 'remoteDescription:', !!remoteDesc);
              
              if (!remoteDesc || !remoteDesc.type) {
                console.log('⏳ Queueing ICE candidate until remoteDescription is set');
                candidatesQueueRef.current.push(payload);
                setQueuedCandidatesCount(candidatesQueueRef.current.length);
              } else {
                try {
                  await pc.addIceCandidate(payload);
                  console.log('✅ ICE candidate added immediately');
                } catch (e) {
                  console.log('❌ addIceCandidate error:', e);
                }
              }
            } else {
              console.log('⏳ No PC yet, queueing ICE candidate');
              candidatesQueueRef.current.push(payload);
              setQueuedCandidatesCount(candidatesQueueRef.current.length);
            }
          }
        } catch (e) {
          console.log('Signaling message parse error:', e);
        }
      };

      ws.onerror = (e) => {
        console.log('❌ Signaling WebSocket error:', e);
        console.log('🔍 Error details:', e);
        console.log('🔍 Error type:', e.type);
        setDebugSignalingStatus('error');
      };
      
      ws.onclose = (e) => {
        console.log('🔌 Signaling connection closed');
        console.log('🔍 Close code:', e.code);
        console.log('🔍 Close reason:', e.reason);
        console.log('🔍 Was clean:', e.wasClean);
        setDebugSignalingStatus('closed');
      };
      
    } catch (e) {
      console.log('Could not connect to signaling server:', e);
      setDebugSignalingStatus('failed');
    }
  }, [createPeerConnection, startCamera]);

  useEffect(() => {
    // טוען את פרופיל המשתמש והמשתמש הנוכחי
    const profile = localStorage.getItem('userProfile');
    const match = localStorage.getItem('currentMatch');
    
    if (!profile || !match) {
      router.push('/search');
      return;
    }
    
    setUserProfile(JSON.parse(profile));
    setCurrentMatch(JSON.parse(match));

    // בדיקה אם זו גישה דרך רשת - ברירת מחדל מצב סימולציה
    if (typeof window !== 'undefined') {
      const demoUser = localStorage.getItem('demoUser');

      if (demoUser) {
        // Demo mode - always try WebRTC signaling
        console.log('Demo mode detected - user:', demoUser);
        console.log('Starting camera and signaling...');
        
        // Start camera first, with fallback to dummy stream
        startCamera().then(() => {
          // Then initialize signaling
          setTimeout(() => {
            initSignaling(demoUser as string).catch((e) => 
              console.log('Signaling init error:', e)
            );
          }, 500);
        }).catch(() => {
          // If startCamera fails completely, create dummy stream and continue
          console.log('🎭 StartCamera failed, creating dummy stream for demo...');
          const dummyStream = createDummyStream();
          localStreamRef.current = dummyStream;
          setLocalStreamPresent(true);
          setCameraStatus('simulated');
          setIsSimulatedMode(true);
          
          // Still initialize signaling
          setTimeout(() => {
            initSignaling(demoUser as string).catch((e) => 
              console.log('Signaling init error:', e)
            );
          }, 500);
        });
      } else {
        // Regular mode - try camera regardless of network/localhost
        console.log('Regular mode - attempting camera access...');
        startCamera();
      }
    }

    // טיימר לספירה לאחור
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsChatActive(false);
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [router, initSignaling, startCamera, createDummyStream]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const endChat = () => {
    // עצירת הווידאו
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach(track => track.stop());
    }
    
    // סגירת החיבור
    if (pcRef.current) {
      pcRef.current.close();
    }
    
    if (wsRef.current) {
      wsRef.current.close();
    }
    
    router.push('/decision');
  };

  if (!currentMatch || !userProfile) {
    return <div>טוען...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-400 to-purple-500">
      {/* Debug overlay */}
      <div className="fixed top-4 right-4 bg-black bg-opacity-70 text-white p-2 rounded text-sm z-50">
        <div>Camera: {cameraStatus}</div>
        <div>Signaling: {debugSignalingStatus}</div>
        <div>PC: {pcState}</div>
        <div>Queued candidates: {queuedCandidatesCount}</div>
        <div>Queued answer: {answerQueueRef.current ? 'yes' : 'no'}</div>
        <div>Local stream: {localStreamPresent ? 'yes' : 'no'}</div>
        <div>Remote stream: {remoteStreamPresent ? 'yes' : 'no'}</div>
        <button
          onClick={async () => {
            console.log('🔍 Manual permissions check...');
            try {
              const result = await navigator.permissions.query({ name: 'camera' as PermissionName });
              console.log('📹 Camera permission:', result.state);
            } catch (e) {
              console.log('❌ Permission check failed:', e);
            }
          }}
          className="mt-2 bg-blue-700 px-2 py-1 rounded text-xs mr-1"
        >Check Permissions</button>
        <button
          onClick={startCamera}
          className="mt-2 bg-gray-700 px-2 py-1 rounded text-xs mr-1"
        >Start Camera</button>
        <button
          onClick={() => {
            const demoUser = localStorage.getItem('demoUser');
            if (demoUser) {
              initSignaling(demoUser);
            }
          }}
          className="mt-2 bg-gray-700 px-2 py-1 rounded text-xs"
        >Retry Signaling</button>
      </div>

      {/* הדר עם פרטי המשתמש והזמן */}
      <div className="bg-white shadow-lg p-4">
        {typeof window !== 'undefined' && localStorage.getItem('demoUser') && (
          <div className="bg-green-100 border border-green-400 rounded-lg p-2 mb-4 text-center">
            <p className="text-sm text-green-800">
              🎭 <strong>הדגמה פעילה:</strong> שני מחשבים מחוברים לשיחת וידאו!
              <span className="block mt-1">
                📱 <strong>מצב רשת:</strong> WebRTC peer-to-peer video sharing
              </span>
            </p>
          </div>
        )}
        <div className="flex justify-between items-center max-w-4xl mx-auto">
          <div className="text-center">
            <h2 className="font-bold text-lg">{currentMatch.name}</h2>
            <p className="text-gray-600">בן/בת {currentMatch.age}</p>
          </div>
          
          <div className="text-center">
            <div className={`text-2xl font-bold ${timeLeft < 60 ? 'text-red-500' : 'text-blue-600'}`}>
              ⏰ {formatTime(timeLeft)}
            </div>
            <p className="text-sm text-gray-600">זמן נותר</p>
          </div>
          
          <div className="text-center">
            <h2 className="font-bold text-lg">{userProfile.name}</h2>
            <p className="text-gray-600">זה אתה!</p>
          </div>
        </div>
      </div>

      {/* אזור הווידאו */}
      <div className="flex-1 p-4">
        <div className="max-w-6xl mx-auto">
          {isChatActive ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[500px]">
              {/* הווידאו שלך - local video */}
              <div className={`rounded-xl overflow-hidden relative shadow-lg border-4 ${
                cameraStatus === 'active' ? 'border-green-400 bg-gray-900' : 
                cameraStatus === 'simulated' ? 'border-blue-400 bg-gradient-to-br from-blue-300 to-green-300' :
                'border-red-400 bg-gray-800'
              }`}>
                <video
                  ref={localVideoRef}
                  autoPlay
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                  style={{
                    display: cameraStatus === 'simulated' || cameraStatus === 'error' ? 'none' : 'block',
                    transform: 'scaleX(-1)'
                  }}
                />
                
                {cameraStatus === 'loading' && (
                  <div className="w-full h-full flex items-center justify-center bg-gray-600 text-white">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white mx-auto mb-4"></div>
                      <p className="text-xl">מתחבר למצלמה...</p>
                    </div>
                  </div>
                )}
                
                {cameraStatus === 'simulated' && (
                  <div className="w-full h-full flex items-center justify-center text-white">
                    <div className="text-center">
                      <div className="text-8xl mb-4">🎭</div>
                      <p className="text-2xl font-bold mb-2">{userProfile?.name}</p>
                      <p className="text-lg">מצב סימולציה</p>
                      <div className="mt-4 flex justify-center">
                        <div className="w-4 h-4 bg-blue-400 rounded-full mr-2 animate-pulse"></div>
                        <span className="text-sm">פעיל (ללא מצלמה)</span>
                      </div>
                    </div>
                  </div>
                )}
                
                {cameraStatus === 'error' && (
                  <div className="w-full h-full flex items-center justify-center bg-gray-700 text-white">
                    <div className="text-center">
                      <div className="text-6xl mb-4">❌</div>
                      <p className="text-xl font-bold mb-2">שגיאה במצלמה</p>
                      <p className="text-sm mb-4">בדוק את הקונסול למידע נוסף</p>
                      <div className="bg-red-600 bg-opacity-50 rounded-lg p-3 text-xs">
                        <p>🔍 פתח Developer Tools (F12)</p>
                        <p>📋 בדוק בקונסול את השגיאות</p>
                        <p>🎥 וודא שהמצלמה לא בשימוש</p>
                        <p>🔐 תן הרשאה למצלמה</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="absolute top-4 left-4 bg-black bg-opacity-90 text-white px-3 py-2 rounded-lg font-semibold flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-2 ${
                    cameraStatus === 'active' ? 'bg-green-400 animate-pulse' : 
                    cameraStatus === 'simulated' ? 'bg-blue-400 animate-pulse' :
                    cameraStatus === 'loading' ? 'bg-yellow-400 animate-spin' :
                    'bg-red-400'
                  }`}></div>
                  המצלמה שלך 📹
                </div>
                <div className="absolute bottom-4 right-4 bg-black bg-opacity-70 text-white px-3 py-2 rounded-lg text-sm">
                  🎥 LOCAL
                </div>
              </div>
              
              {/* וידאו של השותף - remote video */}
              <div className={`rounded-xl overflow-hidden relative shadow-lg border-4 ${
                remoteStreamPresent ? 'border-green-400 bg-gray-900' : 'border-yellow-400 bg-gradient-to-br from-pink-300 to-purple-300'
              }`}>
                <video
                  ref={remoteVideoRef}
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                  style={{
                    display: remoteStreamPresent ? 'block' : 'none'
                  }}
                />
                
                {!remoteStreamPresent && (
                  <div className="w-full h-full flex items-center justify-center text-white">
                    <div className="text-center">
                      <div className="text-8xl mb-4">👤</div>
                      <p className="text-2xl font-bold mb-2">{currentMatch.name}</p>
                      <p className="text-lg opacity-90">מחכה לחיבור...</p>
                      <div className="mt-4 flex justify-center">
                        <div className="w-4 h-4 bg-yellow-400 rounded-full mr-2 animate-pulse"></div>
                        <span className="text-sm">מתחבר</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="absolute top-4 left-4 bg-black bg-opacity-90 text-white px-3 py-2 rounded-lg font-semibold flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-2 ${
                    remoteStreamPresent ? 'bg-green-400 animate-pulse' : 'bg-yellow-400 animate-pulse'
                  }`}></div>
                  {currentMatch.name} 📹
                </div>
                <div className="absolute bottom-4 right-4 bg-black bg-opacity-70 text-white px-3 py-2 rounded-lg text-sm">
                  🎥 REMOTE
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">⏰ הזמן נגמר!</h2>
              <p className="text-gray-600 mb-6">השיחה הסתיימה. מה חשבת על {currentMatch.name}?</p>
            </div>
          )}

          {/* כפתורי פעולה */}
          <div className="bg-gray-50 p-6 border-t mt-4 rounded-lg">
            <div className="flex justify-center space-x-4">
              <button 
                onClick={endChat}
                className="bg-pink-500 text-white px-8 py-3 rounded-lg hover:bg-pink-600 transition duration-200 font-semibold"
              >
                🎯 סיים צ&apos;אט והחלט
              </button>
              
              <button 
                onClick={startCamera}
                className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition duration-200 font-semibold"
              >
                📹 הפעל מצלמה
              </button>
              
              <button 
                onClick={() => {
                  const demoUser = localStorage.getItem('demoUser');
                  if (demoUser) {
                    initSignaling(demoUser);
                  }
                }}
                className="bg-purple-500 text-white px-6 py-3 rounded-lg hover:bg-purple-600 transition duration-200 font-semibold"
              >
                🔄 חדש חיבור
              </button>
            </div>
          </div>

          {/* פרטי השותף */}
          <div className="bg-white rounded-lg p-4 mt-4">
            <h3 className="font-bold text-lg mb-2">על {currentMatch.name}:</h3>
            <p className="text-gray-700">{currentMatch.interests}</p>
          </div>

          {/* כפתורי פעולה */}
          <div className="flex justify-center space-x-4 mt-6">
            {isChatActive ? (
              <button
                onClick={endChat}
                className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition duration-200 font-medium"
              >
                סיים שיחה 📞
              </button>
            ) : (
              <button
                onClick={endChat}
                className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition duration-200 font-medium"
              >
                המשך להחלטה ➡️
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
