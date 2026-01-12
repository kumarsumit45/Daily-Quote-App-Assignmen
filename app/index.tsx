import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Share,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useQuotesStore } from '../store/quotesStore';
import { SAMPLE_QUOTES } from '../constants/quotes';
import { COLORS } from '../constants/colors';

export default function Index() {
  const router = useRouter();
  const { currentQuote, setCurrentQuote, addToFavorites, removeFromFavorites, isFavorite, favorites } = useQuotesStore();
  const [isQuoteSaved, setIsQuoteSaved] = useState(false);

  useEffect(() => {
    if (!currentQuote) {
      const randomQuote = SAMPLE_QUOTES[Math.floor(Math.random() * SAMPLE_QUOTES.length)];
      setCurrentQuote(randomQuote);
    }
  }, []);

  useEffect(() => {
    if (currentQuote) {
      setIsQuoteSaved(isFavorite(currentQuote.id));
    }
  }, [currentQuote, favorites]);

  const handleNewQuote = () => {
    const randomQuote = SAMPLE_QUOTES[Math.floor(Math.random() * SAMPLE_QUOTES.length)];
    setCurrentQuote(randomQuote);
  };

  const handleSave = () => {
    if (currentQuote) {
      if (isQuoteSaved) {
        removeFromFavorites(currentQuote.id);
      } else {
        addToFavorites(currentQuote);
      }
    }
  };

  const handleShare = async () => {
    if (currentQuote) {
      try {
        await Share.share({
          message: `"${currentQuote.text}"\n\n— ${currentQuote.author}`,
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    }
  };

  const handleFavoritesPress = () => {
    router.push('/favorites');
  };

  if (!currentQuote) {
    return null;
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Daily Wisdom</Text>
          <TouchableOpacity
            style={styles.favoritesButton}
            onPress={handleFavoritesPress}
          >
            {favorites.length > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{favorites.length}</Text>
              </View>
            )}
            <Ionicons name="heart" size={28} color={COLORS.favorite} />
          </TouchableOpacity>
        </View>

        {/* Quote Card */}
        <View style={styles.quoteCard}>
          <View style={styles.quoteIconContainer}>
            <Text style={styles.quoteIcon}>"</Text>
          </View>

          <Text style={styles.quoteText}>{currentQuote.text}</Text>

          <View style={styles.divider} />

          <Text style={styles.authorName}>{currentQuote.author}</Text>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={[
                styles.saveButton,
                isQuoteSaved && styles.saveButtonActive
              ]}
              onPress={handleSave}
            >
              <Ionicons
                name="heart"
                size={20}
                color={COLORS.favorite}
              />
              <Text style={styles.buttonText}>
                {isQuoteSaved ? 'Saved' : 'Save'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.shareButton}
              onPress={handleShare}
            >
              <Ionicons
                name="share-social"
                size={20}
                color={COLORS.primary}
              />
              <Text style={styles.buttonText}>Share</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Author Bio */}
        <Text style={styles.bioText}>{currentQuote.bio}</Text>
      </ScrollView>

      {/* New Quote Button */}
      <TouchableOpacity
        style={styles.newQuoteButton}
        onPress={handleNewQuote}
      >
        <Ionicons name="refresh" size={24} color="#000" />
        <Text style={styles.newQuoteButtonText}>New Quote</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  favoritesButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.cardBackground,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: COLORS.favorite,
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  badgeText: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: 'bold',
  },
  quoteCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 24,
    padding: 32,
    marginBottom: 20,
  },
  quoteIconContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  quoteIcon: {
    fontSize: 48,
    color: COLORS.quoteMark,
    fontWeight: 'bold',
  },
  quoteText: {
    fontSize: 28,
    fontStyle: 'italic',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 38,
  },
  divider: {
    width: 80,
    height: 3,
    backgroundColor: COLORS.divider,
    alignSelf: 'center',
    marginBottom: 16,
  },
  authorName: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 32,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.buttonSave,
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 30,
    gap: 8,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  saveButtonActive: {
    borderColor: COLORS.buttonSaveBorder,
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 30,
    gap: 8,
  },
  buttonText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '600',
  },
  bioText: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 10,
  },
  newQuoteButton: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    backgroundColor: COLORS.primary,
    paddingVertical: 18,
    borderRadius: 30,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    shadowColor: COLORS.primary,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 10,
  },
  newQuoteButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
});
