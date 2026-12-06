import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

// MY LISTINGS
const listings = [
  {
    id: '1',
    title: 'Winter Jacket',
    category: 'Clothes',
    status: 'Available',
    offer: 'Exchange',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400',
  },
  {
    id: '2',
    title: 'Programming Books',
    category: 'Books',
    status: 'Reserved',
    offer: 'Donate for Free',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
  },
  {
    id: '3',
    title: 'Study Lamp',
    category: 'Home',
    status: 'Completed',
    offer: 'Donate for Free',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
  },
];

// RECEIVED REQUESTS
const receivedRequests = [
  {
    id: '1',
    item: 'Winter Jacket',
    person: 'Ali Ahmed',
    type: 'Exchange',

    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400',

    itemCategory: 'Clothes',
    itemCondition: 'Good',
    itemDescription:
      'A warm winter jacket in good condition. Suitable for cold weather.',

    offeredItem: 'Bluetooth Headphones',
    offeredCategory: 'Electronics',
    offeredCondition: 'Good',

    offeredImage:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',

    offeredDescription:
      'Wireless Bluetooth headphones with clear sound and comfortable ear cushions.',

    status: 'Pending',
  },
  {
    id: '2',
    item: 'Programming Books',
    person: 'Sara Khan',
    type: 'Donate for Free',

    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',

    itemCategory: 'Books',
    itemCondition: 'Like New',
    itemDescription:
      'A set of programming books covering beginner to intermediate topics.',

    status: 'Accepted',
  },
];

// SENT REQUESTS
const sentRequests = [
  {
    id: '1',
    item: 'Office Chair',
    owner: 'Ahmed Raza',
    type: 'Exchange',

    image: 'https://images.unsplash.com/photo-1598300053653-8a8f2e8f3b3c?w=400',

    itemCategory: 'Furniture',
    itemCondition: 'Good',
    itemDescription:
      'A comfortable office chair with adjustable height and a supportive backrest.',

    offeredItem: 'Study Table',
    offeredCategory: 'Furniture',
    offeredCondition: 'Good',

    offeredImage:
      'https://images.unsplash.com/photo-1517256673644-36ad11246d21?w=400',

    offeredDescription:
      'A compact study table suitable for a student room.',

    status: 'Pending',
  },
  {
    id: '2',
    item: 'Novel Collection',
    owner: 'Fatima Noor',
    type: 'Donate for Free',

    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',

    itemCategory: 'Books',
    itemCondition: 'Good',
    itemDescription:
      'A collection of fiction and classic novels in readable condition.',

    status: 'Accepted',
  },
  {
    id: '3',
    item: 'Headphones',
    owner: 'Usman Ali',
    type: 'Exchange',

    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',

    itemCategory: 'Electronics',
    itemCondition: 'Like New',
    itemDescription:
      'Over-ear headphones with good audio quality and a comfortable fit.',

    offeredItem: 'Wireless Mouse',
    offeredCategory: 'Electronics',
    offeredCondition: 'Like New',

    offeredImage:
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',

    offeredDescription:
      'A wireless computer mouse in excellent working condition.',

    status: 'Rejected',
  },
];

export default function ActivityScreen() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState('My Listings');

  const [receivedRequestsData, setReceivedRequestsData] =
    useState(receivedRequests);

  const [expandedRequests, setExpandedRequests] = useState({});

  const tabs = ['My Listings', 'Received', 'Sent'];

  // EXPAND / COLLAPSE REQUEST DETAILS
  const toggleRequestDetails = (requestId, isReceived) => {
    const key = `${isReceived ? 'received' : 'sent'}-${requestId}`;

    setExpandedRequests((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };

  // ACCEPT / REJECT REQUEST
  const handleRequestAction = (requestId, newStatus) => {
    setReceivedRequestsData((previousRequests) =>
      previousRequests.map((request) =>
        request.id === requestId
          ? { ...request, status: newStatus }
          : request
      )
    );
  };

  const openItemDetails = () => {
    router.push('/item-details');
  };

  // STATUS COLORS
  const getStatusStyle = (status) => {
    switch (status) {
      case 'Available':
      case 'Accepted':
        return styles.greenStatus;

      case 'Pending':
      case 'Reserved':
        return styles.orangeStatus;

      case 'Rejected':
        return styles.redStatus;

      case 'Completed':
        return styles.grayStatus;

      default:
        return styles.grayStatus;
    }
  };

  // REUSABLE IMAGE COMPONENT
  const ItemImage = ({ uri, style }) => (
    <Image
      source={{ uri }}
      style={style}
      resizeMode="cover"
    />
  );

  // MY LISTINGS
  const renderListing = (item) => (
    <TouchableOpacity
      style={styles.listingCard}
      key={item.id}
      activeOpacity={0.8}
      onPress={openItemDetails}
    >
      <ItemImage
        uri={item.image}
        style={styles.listingImage}
      />

      <View style={styles.listingDetails}>
        <Text style={styles.itemTitle}>
          {item.title}
        </Text>

        <Text style={styles.itemCategory}>
          {item.category}
        </Text>

        <View style={styles.cardBottom}>
          <Text style={styles.offerText}>
            {item.offer}
          </Text>

          <Text style={[
            styles.status,
            getStatusStyle(item.status)
          ]}>
            {item.status}
          </Text>
        </View>
      </View>

      <Ionicons
        name="chevron-forward"
        size={19}
        color="#9AA49A"
      />
    </TouchableOpacity>
  );

  // RECEIVED AND SENT REQUEST CARDS
  const renderRequest = (request, isReceived) => {
    const expansionKey =
      `${isReceived ? 'received' : 'sent'}-${request.id}`;

    const isExpanded = Boolean(expandedRequests[expansionKey]);

    const personName = isReceived
      ? request.person
      : request.owner;

    const hasExchangeOffer =
      request.type === 'Exchange' && request.offeredItem;

    return (
      <View style={styles.requestCard} key={expansionKey}>

        {/* REQUEST HEADER */}

        <View style={styles.requestHeader}>
          <ItemImage
            uri={request.image}
            style={styles.requestImage}
          />

          <View style={styles.requestDetails}>
            <Text style={styles.requestItem}>
              {request.item}
            </Text>

            <Text style={styles.requestPerson}>
              {isReceived ? 'From: ' : 'Owner: '}
              {personName}
            </Text>

            <Text style={styles.requestType}>
              {request.type}
            </Text>
          </View>

          <Text style={[
            styles.status,
            getStatusStyle(request.status)
          ]}>
            {request.status}
          </Text>
        </View>

        {/* VIEW DETAILS BUTTON */}

        <TouchableOpacity
          style={styles.viewDetailsButton}
          activeOpacity={0.75}
          onPress={() =>
            toggleRequestDetails(request.id, isReceived)
          }
        >
          <Text style={styles.viewDetailsText}>
            {isExpanded ? 'Hide Details' : 'View Details'}
          </Text>

          <Ionicons
            name={isExpanded ? 'chevron-up' : 'chevron-down'}
            size={16}
            color="#245B45"
          />
        </TouchableOpacity>

        {/* EXPANDED DETAILS */}

        {isExpanded && (
          <View style={styles.expandedDetails}>

            {/* REQUESTED ITEM DETAILS */}

            <Text style={styles.detailSectionTitle}>
              Requested Item
            </Text>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>
                Category
              </Text>

              <Text style={styles.detailValue}>
                {request.itemCategory || 'Not specified'}
              </Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>
                Condition
              </Text>

              <Text style={styles.detailValue}>
                {request.itemCondition || 'Not specified'}
              </Text>
            </View>

            <Text style={styles.detailLabel}>
              Description
            </Text>

            <Text style={styles.detailDescription}>
              {request.itemDescription ||
                'No description available.'}
            </Text>

            {/* EXCHANGE OFFER DETAILS */}

            {hasExchangeOffer && (
              <View style={styles.exchangeDetails}>

                <View style={styles.exchangeHeading}>
                  <Ionicons
                    name="swap-horizontal"
                    size={18}
                    color="#245B45"
                  />

                  <Text style={styles.exchangeTitle}>
                    {isReceived
                      ? 'Item Offered by Requester'
                      : 'Your Exchange Offer'}
                  </Text>
                </View>

                <View style={styles.exchangeItemRow}>
                  <ItemImage
                    uri={request.offeredImage}
                    style={styles.offeredImage}
                  />

                  <View style={styles.offeredDetails}>
                    <Text style={styles.offerValue}>
                      {request.offeredItem}
                    </Text>

                    <Text style={styles.offerCondition}>
                      Category: {request.offeredCategory || 'Not specified'}
                    </Text>

                    <Text style={styles.offerCondition}>
                      Condition: {request.offeredCondition || 'Not specified'}
                    </Text>
                  </View>
                </View>

                <Text style={[
                  styles.detailLabel,
                  { marginTop: 10 }
                ]}>
                  Description
                </Text>

                <Text style={styles.detailDescription}>
                  {request.offeredDescription ||
                    'No description available.'}
                </Text>

              </View>
            )}

          </View>
        )}

        {/* ACCEPT AND REJECT BUTTONS */}

        {isReceived && request.status === 'Pending' && (
          <View style={styles.actionButtons}>

            <TouchableOpacity
              style={styles.acceptButton}
              onPress={() =>
                handleRequestAction(request.id, 'Accepted')
              }
            >
              <Text style={styles.acceptText}>
                Accept
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.rejectButton}
              onPress={() =>
                handleRequestAction(request.id, 'Rejected')
              }
            >
              <Text style={styles.rejectText}>
                Reject
              </Text>
            </TouchableOpacity>

          </View>
        )}

      </View>
    );
  };

  // TAB CONTENT
  const renderContent = () => {
    if (activeTab === 'My Listings') {
      return listings.length > 0 ? (
        listings.map(renderListing)
      ) : (
        <EmptyState message="You haven't listed any items yet." />
      );
    }

    if (activeTab === 'Received') {
      return receivedRequestsData.length > 0 ? (
        receivedRequestsData.map((request) =>
          renderRequest(request, true)
        )
      ) : (
        <EmptyState message="No requests received yet." />
      );
    }

    return sentRequests.length > 0 ? (
      sentRequests.map((request) =>
        renderRequest(request, false)
      )
    ) : (
      <EmptyState message="You haven't sent any requests yet." />
    );
  };

  // TAB COUNTS
  const getCount = () => {
    if (activeTab === 'My Listings') {
      return listings.length;
    }

    if (activeTab === 'Received') {
      return receivedRequestsData.length;
    }

    return sentRequests.length;
  };

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={['top']}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >

        <Text style={styles.heading}>
          My Activity
        </Text>

        <Text style={styles.subtitle}>
          Manage your listings and requests.
        </Text>

        {/* TABS */}

        <View style={styles.tabsContainer}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tab,
                activeTab === tab && styles.activeTab,
              ]}
              onPress={() => setActiveTab(tab)}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.activeTabText,
                ]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* SECTION HEADER */}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            {activeTab}
          </Text>

          <Text style={styles.count}>
            {getCount()}
          </Text>
        </View>

        {/* CONTENT */}

        {renderContent()}

        <Text style={styles.footerText}>
          Every shared item makes a difference.
        </Text>

      </ScrollView>
    </SafeAreaView>
  );
}

// EMPTY STATE
function EmptyState({ message }) {
  return (
    <View style={styles.emptyState}>
      <Ionicons
        name="file-tray-outline"
        size={42}
        color="#A8C5AE"
      />

      <Text style={styles.emptyText}>
        {message}
      </Text>
    </View>
  );
}

// STYLES
const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: '#F7F5EA',
  },

  container: {
    flex: 1,
    backgroundColor: '#F7F5EA',
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 30,
  },

  heading: {
    fontSize: 27,
    fontWeight: '800',
    color: '#183B2E',
  },

  subtitle: {
    fontSize: 14,
    color: '#7B847B',
    marginTop: 6,
    marginBottom: 24,
  },

  // TABS

  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#E7EFE5',
    padding: 5,
    borderRadius: 13,
    marginBottom: 25,
  },

  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 10,
  },

  activeTab: {
    backgroundColor: '#245B45',
  },

  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#647267',
  },

  activeTabText: {
    color: '#FFFFFF',
  },

  // SECTION HEADER

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    gap: 9,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#183B2E',
  },

  count: {
    backgroundColor: '#E7EFE5',
    color: '#245B45',
    fontSize: 11,
    fontWeight: '700',
    overflow: 'hidden',
    borderRadius: 10,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },

  // MY LISTINGS

  listingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EDF0E9',
  },

  listingImage: {
    width: 76,
    height: 76,
    borderRadius: 12,
    backgroundColor: '#E7EFE5',
  },

  listingDetails: {
    flex: 1,
    marginLeft: 13,
  },

  itemTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#183B2E',
  },

  itemCategory: {
    fontSize: 11,
    color: '#92998F',
    marginTop: 4,
  },

  cardBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 9,
    gap: 5,
  },

  offerText: {
    fontSize: 10,
    color: '#7B847B',
  },

  // STATUS

  status: {
    fontSize: 10,
    fontWeight: '700',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 10,
    overflow: 'hidden',
  },

  greenStatus: {
    backgroundColor: '#E2F1E5',
    color: '#287344',
  },

  orangeStatus: {
    backgroundColor: '#FFF0D9',
    color: '#B47B27',
  },

  redStatus: {
    backgroundColor: '#FCE8E5',
    color: '#BD5147',
  },

  grayStatus: {
    backgroundColor: '#ECEEEA',
    color: '#6F786F',
  },

  // REQUEST CARDS

  requestCard: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 15,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#EDF0E9',
  },

  requestHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  requestImage: {
    width: 65,
    height: 65,
    borderRadius: 11,
    backgroundColor: '#E7EFE5',
  },

  requestDetails: {
    flex: 1,
    marginLeft: 11,
  },

  requestItem: {
    fontSize: 13,
    fontWeight: '700',
    color: '#183B2E',
  },

  requestPerson: {
    fontSize: 11,
    color: '#899188',
    marginTop: 5,
  },

  requestType: {
    fontSize: 10,
    color: '#245B45',
    fontWeight: '600',
    marginTop: 5,
  },

  // VIEW DETAILS BUTTON

  viewDetailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    marginTop: 13,
    paddingVertical: 9,
    borderRadius: 9,
    backgroundColor: '#E7EFE5',
  },

  viewDetailsText: {
    color: '#245B45',
    fontSize: 11,
    fontWeight: '700',
  },

  // EXPANDED DETAILS

  expandedDetails: {
    marginTop: 13,
    paddingTop: 13,
    borderTopWidth: 1,
    borderTopColor: '#EDF0E9',
  },

  detailSectionTitle: {
    color: '#183B2E',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 9,
  },

  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },

  detailLabel: {
    color: '#899188',
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 5,
  },

  detailValue: {
    color: '#37443B',
    fontSize: 11,
    fontWeight: '600',
    flexShrink: 1,
    textAlign: 'right',
  },

  detailDescription: {
    color: '#647267',
    fontSize: 11,
    lineHeight: 17,
    marginBottom: 5,
  },

  // EXCHANGE DETAILS

  exchangeDetails: {
    backgroundColor: '#F1F6EF',
    borderRadius: 11,
    padding: 12,
    marginTop: 14,
  },

  exchangeHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 12,
  },

  exchangeTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#245B45',
  },

  exchangeItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  offeredImage: {
    width: 65,
    height: 65,
    borderRadius: 10,
    backgroundColor: '#E7EFE5',
  },

  offeredDetails: {
    flex: 1,
    marginLeft: 12,
  },

  offerValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#183B2E',
  },

  offerCondition: {
    fontSize: 11,
    color: '#7B847B',
    marginTop: 5,
  },

  // ACCEPT / REJECT BUTTONS

  actionButtons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },

  acceptButton: {
    flex: 1,
    backgroundColor: '#245B45',
    paddingVertical: 11,
    borderRadius: 9,
    alignItems: 'center',
  },

  acceptText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },

  rejectButton: {
    flex: 1,
    backgroundColor: '#FCE8E5',
    paddingVertical: 11,
    borderRadius: 9,
    alignItems: 'center',
  },

  rejectText: {
    color: '#BD5147',
    fontSize: 12,
    fontWeight: '700',
  },

  // EMPTY STATE

  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    paddingVertical: 40,
    paddingHorizontal: 20,
  },

  emptyText: {
    fontSize: 13,
    color: '#899188',
    marginTop: 12,
    textAlign: 'center',
  },

  // FOOTER

  footerText: {
    textAlign: 'center',
    color: '#92998F',
    fontSize: 11,
    marginTop: 25,
  },

});