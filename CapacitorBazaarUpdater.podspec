Pod::Spec.new do |s|
  s.name = 'CapacitorBazaarUpdater'
  s.version = '1.0.0'
  s.summary = 'Capacitor plugin for BazaarUpdater Android SDK'
  s.license = 'Apache-2.0'
  s.homepage = 'https://github.com/yourusername/capacitor-bazaar-updater'
  s.author = 'Your Name'
  s.source = { :git => 'https://github.com/yourusername/capacitor-bazaar-updater', :tag => s.version.to_s }
  s.source_files = 'ios/Plugin/**/*.{swift,h,m,c,cc,mm,cpp}'
  s.ios.deployment_target  = '12.0'
  s.dependency 'Capacitor'
  s.swift_version = '5.1'
end
