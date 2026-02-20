import 'package:flutter/material.dart';
import 'theme/app_theme.dart';
import 'features/auth/auth_screen.dart';
import 'features/trips/trip_list_screen.dart';

void main() {
  runApp(const LoadShareDriverApp());
}

class LoadShareDriverApp extends StatelessWidget {
  const LoadShareDriverApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'LoadShare Driver',
      theme: AppTheme.lightTheme,
      initialRoute: '/',
      routes: {
        '/': (context) => const AuthScreen(),
        '/trips': (context) => const TripListScreen(),
      },
      debugShowCheckedModeBanner: false,
    );
  }
}
