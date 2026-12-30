import { View, Text, StyleSheet } from 'react-native'
import { BRAND } from '@planora/shared-constants'
import { colors } from '../lib/theme'

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.brand}>{BRAND.name}</Text>
      <Text style={styles.tagline}>{BRAND.tagline}</Text>
      <Text style={styles.status}>Mobile architecture scaffold — not ready for store publication.</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: colors.ivory },
  brand: { color: colors.forest, fontSize: 32, fontWeight: '700' },
  tagline: { color: colors.muted, fontSize: 15, marginTop: 8 },
  status: { color: colors.pine, fontSize: 13, marginTop: 24 },
})
